package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.Page;
import ge.opes.api.domain.PageTranslation;
import ge.opes.api.domain.PageSection;
import ge.opes.api.domain.PageSectionItem;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.PageRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class AdminPageService {

    private static final Set<String> RETIRED_PAGE_CODES = Set.of("team", "consultation");

    private final PageRepository pages;
    private final AdminSupport support;
    private final AuditService audit;

    public AdminPageService(PageRepository pages, AdminSupport support, AuditService audit) {
        this.pages = pages;
        this.support = support;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.PageView> list() {
        return pages.findAllByOrderBySortOrderAsc().stream()
                .filter(page -> !RETIRED_PAGE_CODES.contains(page.getCode()))
                .map(this::view)
                .toList();
    }

    @Transactional(readOnly = true)
    public AdminDtos.PageView get(Integer id) {
        Page page = load(id);
        if (RETIRED_PAGE_CODES.contains(page.getCode())) {
            throw new NotFoundException("Page is no longer managed separately");
        }
        return view(page);
    }

    @Transactional
    public AdminDtos.PageView update(Integer id, AdminDtos.PageUpsert request) {
        Page page = load(id);
        ContentStatus status = AdminSupport.parseEnum(ContentStatus.class, request.status(), page.getStatus());
        page.setStatus(status);
        if (request.sortOrder() != null) {
            page.setSortOrder(request.sortOrder());
        }
        page.setOgImage(support.image(request.ogImageId()));
        if (request.publishedAt() != null) {
            page.setPublishedAt(request.publishedAt());
        }
        if (status == ContentStatus.PUBLISHED && page.getPublishedAt() == null) {
            page.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            page.getTranslations().clear();
            page.getTranslations().putAll(normalizeTranslations(page, request.translations()));
        }
        if (request.sections() != null) {
            applySections(page, request.sections());
        }
        Page saved = pages.save(page);
        audit.recordActor("page.updated", "page", saved.getId().longValue(),
                Map.of("code", saved.getCode(), "status", status.name().toLowerCase(java.util.Locale.ROOT)));
        return view(saved);
    }

    /**
     * The home page is addressed by its stable code, not by a public slug.
     * Keeping slugs empty here prevents accidental collisions with ordinary
     * pages such as /about when the admin edits the home page.
     */
    private Map<String, PageTranslation> normalizeTranslations(
            Page page, Map<String, PageTranslation> translations) {
        if (!"home".equals(page.getCode())) {
            return translations;
        }
        Map<String, PageTranslation> normalized = new LinkedHashMap<>();
        translations.forEach((locale, value) -> {
            if (value == null) {
                normalized.put(locale, null);
            } else {
                normalized.put(locale, new PageTranslation(
                        null,
                        value.getTitle(),
                        value.getLead(),
                        value.getBodyHtml(),
                        value.getMetaTitle(),
                        value.getMetaDescription()));
            }
        });
        return normalized;
    }

    private Page load(Integer id) {
        return pages.findById(id).orElseThrow(() -> new NotFoundException("Page not found: " + id));
    }

    private void applySections(Page page, List<AdminDtos.SectionUpsert> specs) {
        Map<Integer, PageSection> existing = new LinkedHashMap<>();
        for (PageSection section : page.getSections()) {
            existing.put(section.getId(), section);
        }
        List<PageSection> next = new ArrayList<>();
        int index = 0;
        for (AdminDtos.SectionUpsert spec : specs) {
            PageSection section;
            if (spec.id() == null) {
                section = new PageSection();
            } else {
                section = existing.remove(spec.id());
                if (section == null) {
                    throw new BadRequestException("Unknown section: " + spec.id());
                }
            }
            section.setPage(page);
            section.setSectionKey(AdminSupport.requireText(spec.sectionKey(), "sectionKey"));
            section.setSectionType(AdminSupport.requireText(spec.sectionType(), "sectionType"));
            section.setSortOrder(spec.sortOrder() == null ? index : spec.sortOrder());
            section.setVisible(spec.visible() == null || spec.visible());
            section.setImage(support.image(spec.imageId()));
            section.setLinkPath(AdminSupport.blankToNull(spec.linkPath()));
            if (spec.translations() != null) {
                section.getTranslations().clear();
                section.getTranslations().putAll(spec.translations());
            }
            if (spec.items() != null) {
                applyItems(section, spec.items());
            }
            next.add(section);
            index++;
        }
        page.getSections().clear();
        page.getSections().addAll(next);
    }

    private void applyItems(PageSection section, List<AdminDtos.ItemUpsert> specs) {
        Map<Integer, PageSectionItem> existing = new LinkedHashMap<>();
        for (PageSectionItem item : section.getItems()) {
            existing.put(item.getId(), item);
        }
        List<PageSectionItem> next = new ArrayList<>();
        int index = 0;
        for (AdminDtos.ItemUpsert spec : specs) {
            PageSectionItem item;
            if (spec.id() == null) {
                item = new PageSectionItem();
            } else {
                item = existing.remove(spec.id());
                if (item == null) {
                    throw new BadRequestException("Unknown section item: " + spec.id());
                }
            }
            item.setSection(section);
            item.setNumber(AdminSupport.blankToNull(spec.number()));
            item.setSortOrder(spec.sortOrder() == null ? index : spec.sortOrder());
            item.setVisible(spec.visible() == null || spec.visible());
            item.setLinkPath(AdminSupport.blankToNull(spec.linkPath()));
            if (spec.translations() != null) {
                item.getTranslations().clear();
                item.getTranslations().putAll(spec.translations());
            }
            next.add(item);
            index++;
        }
        section.getItems().clear();
        section.getItems().addAll(next);
    }

    private AdminDtos.PageView view(Page page) {
        List<AdminDtos.SectionView> sections = page.getSections().stream()
                .map(section -> new AdminDtos.SectionView(
                        section.getId(),
                        section.getSectionKey(),
                        section.getSectionType(),
                        section.getSortOrder(),
                        section.isVisible(),
                        section.getImage() == null ? null : section.getImage().getId(),
                        section.getLinkPath(),
                        new LinkedHashMap<>(section.getTranslations()),
                        section.getItems().stream()
                                .map(item -> new AdminDtos.ItemView(
                                        item.getId(),
                                        item.getNumber(),
                                        item.getSortOrder(),
                                        item.isVisible(),
                                        item.getLinkPath(),
                                        new LinkedHashMap<>(item.getTranslations())))
                                .toList()))
                .toList();
        return new AdminDtos.PageView(
                page.getId(),
                page.getCode(),
                page.getStatus().name().toLowerCase(java.util.Locale.ROOT),
                page.isSystem(),
                page.getSortOrder(),
                page.getPublishedAt(),
                page.getOgImage() == null ? null : page.getOgImage().getId(),
                page.getUpdatedAt(),
                new LinkedHashMap<>(page.getTranslations()),
                sections);
    }
}
