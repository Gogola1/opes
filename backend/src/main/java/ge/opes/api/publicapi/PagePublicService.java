package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.Page;
import ge.opes.api.domain.PageSection;
import ge.opes.api.domain.PageSectionItem;
import ge.opes.api.domain.PageSectionItemTranslation;
import ge.opes.api.domain.PageSectionTranslation;
import ge.opes.api.domain.PageTranslation;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.PageRepository;
import ge.opes.api.web.dto.PageViews;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
public class PagePublicService {

    private final PageRepository pages;
    private final LocaleService locales;

    public PagePublicService(PageRepository pages, LocaleService locales) {
        this.pages = pages;
        this.locales = locales;
    }

    @Transactional(readOnly = true)
    public PageViews.PageView byCode(String code, String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        Page page = pages.findByCodeAndStatus(code, ContentStatus.PUBLISHED)
                .orElseThrow(() -> new NotFoundException("Page not found: " + code));
        return toView(page, locale, locales.defaultLocale());
    }

    @Transactional(readOnly = true)
    public PageViews.PageView bySlug(String slug, String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        Page page = pages.findByTranslationSlug(ContentStatus.PUBLISHED, locale, slug)
                .orElseThrow(() -> new NotFoundException("Page not found: " + slug));
        return toView(page, locale, locales.defaultLocale());
    }

    private PageViews.PageView toView(Page page, String locale, String fallback) {
        PageTranslation translation = Translations.pick(page.getTranslations(), locale, fallback);
        if (translation == null) {
            throw new NotFoundException("Page translation missing: " + page.getCode());
        }
        List<PageViews.SectionView> sections = page.getSections().stream()
                .filter(PageSection::isVisible)
                .map(section -> toSectionView(section, locale, fallback))
                .toList();
        return new PageViews.PageView(
                page.getId(),
                page.getCode(),
                translation.getSlug(),
                translation.getTitle(),
                translation.getLead(),
                translation.getBodyHtml(),
                translation.getMetaTitle(),
                translation.getMetaDescription(),
                MediaUrls.of(page.getOgImage()),
                sections);
    }

    private PageViews.SectionView toSectionView(PageSection section, String locale, String fallback) {
        PageSectionTranslation translation = Translations.pick(section.getTranslations(), locale, fallback);
        String imageAlt = translation == null ? null : translation.getImageAlt();
        List<PageViews.ItemView> items = section.getItems().stream()
                .filter(PageSectionItem::isVisible)
                .map(item -> toItemView(item, locale, fallback))
                .toList();
        return new PageViews.SectionView(
                section.getId(),
                section.getSectionKey(),
                section.getSectionType(),
                section.getSortOrder(),
                translation == null ? null : translation.getEyebrow(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getLead(),
                translation == null ? null : translation.getBodyHtml(),
                translation == null ? null : translation.getQuote(),
                translation == null ? null : translation.getQuoteSource(),
                MediaUrls.of(section.getImage()),
                imageAlt,
                section.getLinkPath(),
                translation == null ? null : translation.getLinkLabel(),
                translation == null ? null : translation.getMetaText(),
                translation == null ? null : translation.getCaption(),
                translation == null ? null : translation.getNote(),
                items);
    }

    private PageViews.ItemView toItemView(PageSectionItem item, String locale, String fallback) {
        PageSectionItemTranslation translation = Translations.pick(item.getTranslations(), locale, fallback);
        return new PageViews.ItemView(
                item.getId(),
                item.getNumber(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getText(),
                item.getLinkPath(),
                translation == null ? null : translation.getLinkLabel(),
                splitTags(translation == null ? null : translation.getTags()));
    }

    static List<String> splitTags(String tags) {
        if (tags == null || tags.isBlank()) {
            return List.of();
        }
        return Arrays.stream(tags.split("·"))
                .map(String::trim)
                .filter(tag -> !tag.isEmpty())
                .toList();
    }
}
