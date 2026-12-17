package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.BlogCategory;
import ge.opes.api.domain.BlogCategoryTranslation;
import ge.opes.api.domain.NewsType;
import ge.opes.api.domain.NewsTypeTranslation;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.BlogCategoryRepository;
import ge.opes.api.repository.NewsTypeRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminReferenceService {

    private final BlogCategoryRepository categories;
    private final NewsTypeRepository types;
    private final AuditService audit;

    public AdminReferenceService(BlogCategoryRepository categories,
                                 NewsTypeRepository types,
                                 AuditService audit) {
        this.categories = categories;
        this.types = types;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.CategoryView> categories() {
        return categories.findAllByOrderBySortOrderAsc().stream()
                .map(category -> new AdminDtos.CategoryView(
                        category.getId(),
                        category.getCode(),
                        category.getSortOrder(),
                        new LinkedHashMap<>(category.getTranslations())))
                .toList();
    }

    @Transactional
    public AdminDtos.CategoryView createCategory(AdminDtos.CategoryUpsert request) {
        BlogCategory category = new BlogCategory();
        category.setCode(AdminSupport.requireText(request.code(), "code"));
        applyCategory(category, request);
        BlogCategory saved = categories.save(category);
        audit.recordActor("category.created", "blog_category", saved.getId().longValue(),
                Map.of("code", saved.getCode()));
        return new AdminDtos.CategoryView(saved.getId(), saved.getCode(), saved.getSortOrder(),
                new LinkedHashMap<>(saved.getTranslations()));
    }

    @Transactional
    public AdminDtos.CategoryView updateCategory(Integer id, AdminDtos.CategoryUpsert request) {
        BlogCategory category = categories.findById(id)
                .orElseThrow(() -> new NotFoundException("Blog category not found: " + id));
        if (request.code() != null && !request.code().isBlank()) {
            category.setCode(request.code().trim());
        }
        applyCategory(category, request);
        BlogCategory saved = categories.save(category);
        audit.recordActor("category.updated", "blog_category", saved.getId().longValue(),
                Map.of("code", saved.getCode()));
        return new AdminDtos.CategoryView(saved.getId(), saved.getCode(), saved.getSortOrder(),
                new LinkedHashMap<>(saved.getTranslations()));
    }

    @Transactional
    public void deleteCategory(Integer id) {
        BlogCategory category = categories.findById(id)
                .orElseThrow(() -> new NotFoundException("Blog category not found: " + id));
        categories.delete(category);
        audit.recordActor("category.deleted", "blog_category", id.longValue(), null);
    }

    private void applyCategory(BlogCategory category, AdminDtos.CategoryUpsert request) {
        if (request.sortOrder() != null) {
            category.setSortOrder(request.sortOrder());
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach((locale, translation) -> {
                if (translation == null) {
                    throw new BadRequestException("Translation for " + locale + " is empty");
                }
                AdminSupport.requireText(translation.getSlug(), "slug[" + locale + "]");
                AdminSupport.requireText(translation.getName(), "name[" + locale + "]");
            });
            category.getTranslations().clear();
            category.getTranslations().putAll(request.translations());
        } else if (category.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.NewsTypeView> newsTypes() {
        return types.findAllByOrderBySortOrderAsc().stream()
                .map(type -> new AdminDtos.NewsTypeView(
                        type.getId(),
                        type.getCode(),
                        type.getSortOrder(),
                        new LinkedHashMap<>(type.getTranslations())))
                .toList();
    }

    @Transactional
    public AdminDtos.NewsTypeView createNewsType(AdminDtos.NewsTypeUpsert request) {
        NewsType type = new NewsType();
        type.setCode(AdminSupport.requireText(request.code(), "code"));
        applyNewsType(type, request);
        NewsType saved = types.save(type);
        audit.recordActor("news_type.created", "news_type", saved.getId().longValue(),
                Map.of("code", saved.getCode()));
        return new AdminDtos.NewsTypeView(saved.getId(), saved.getCode(), saved.getSortOrder(),
                new LinkedHashMap<>(saved.getTranslations()));
    }

    @Transactional
    public AdminDtos.NewsTypeView updateNewsType(Integer id, AdminDtos.NewsTypeUpsert request) {
        NewsType type = types.findById(id)
                .orElseThrow(() -> new NotFoundException("News type not found: " + id));
        if (request.code() != null && !request.code().isBlank()) {
            type.setCode(request.code().trim());
        }
        applyNewsType(type, request);
        NewsType saved = types.save(type);
        audit.recordActor("news_type.updated", "news_type", saved.getId().longValue(),
                Map.of("code", saved.getCode()));
        return new AdminDtos.NewsTypeView(saved.getId(), saved.getCode(), saved.getSortOrder(),
                new LinkedHashMap<>(saved.getTranslations()));
    }

    @Transactional
    public void deleteNewsType(Integer id) {
        NewsType type = types.findById(id)
                .orElseThrow(() -> new NotFoundException("News type not found: " + id));
        types.delete(type);
        audit.recordActor("news_type.deleted", "news_type", id.longValue(), null);
    }

    private void applyNewsType(NewsType type, AdminDtos.NewsTypeUpsert request) {
        if (request.sortOrder() != null) {
            type.setSortOrder(request.sortOrder());
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach((locale, translation) -> {
                if (translation == null) {
                    throw new BadRequestException("Translation for " + locale + " is empty");
                }
                AdminSupport.requireText(translation.getName(), "name[" + locale + "]");
            });
            type.getTranslations().clear();
            type.getTranslations().putAll(request.translations());
        } else if (type.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
    }
}
