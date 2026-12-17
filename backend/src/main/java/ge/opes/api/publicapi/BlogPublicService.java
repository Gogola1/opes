package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.BlogCategory;
import ge.opes.api.domain.BlogCategoryTranslation;
import ge.opes.api.domain.BlogPost;
import ge.opes.api.domain.BlogPostTranslation;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.TeamMember;
import ge.opes.api.domain.TeamMemberTranslation;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.BlogCategoryRepository;
import ge.opes.api.repository.BlogPostRepository;
import ge.opes.api.web.dto.BlogViews;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BlogPublicService {

    private final BlogPostRepository posts;
    private final BlogCategoryRepository categories;
    private final LocaleService locales;

    public BlogPublicService(BlogPostRepository posts, BlogCategoryRepository categories, LocaleService locales) {
        this.posts = posts;
        this.categories = categories;
        this.locales = locales;
    }

    @Transactional(readOnly = true)
    public List<BlogViews.CategoryView> categories(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        return categories.findAllByOrderBySortOrderAsc().stream()
                .map(category -> {
                    BlogCategoryTranslation translation = Translations.pick(category.getTranslations(), locale, fallback);
                    return new BlogViews.CategoryView(
                            category.getCode(),
                            translation == null ? null : translation.getSlug(),
                            translation == null ? category.getCode() : translation.getName());
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public PageResponse<BlogViews.PostSummaryView> list(String requestedLocale, String categorySlug, Pageable pageable) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        Page<BlogPost> page;
        if (categorySlug == null || categorySlug.isBlank()) {
            page = posts.findByStatusOrderByPublishedAtDesc(ContentStatus.PUBLISHED, pageable);
        } else {
            BlogCategory category = categories.findByTranslationSlug(locale, categorySlug)
                    .orElseThrow(() -> new NotFoundException("Blog category not found: " + categorySlug));
            page = posts.findByStatusAndCategoryIdOrderByPublishedAtDesc(
                    ContentStatus.PUBLISHED, category.getId(), pageable);
        }
        return PageResponse.of(page, post -> toSummary(post, locale, fallback));
    }

    @Transactional(readOnly = true)
    public BlogViews.PostDetailView bySlug(String slug, String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        BlogPost post = posts.findByTranslationSlug(ContentStatus.PUBLISHED, locale, slug)
                .orElseThrow(() -> new NotFoundException("Blog post not found: " + slug));
        BlogPostTranslation translation = Translations.pick(post.getTranslations(), locale, fallback);
        return new BlogViews.PostDetailView(
                post.getId(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getExcerpt(),
                translation == null ? null : translation.getBodyHtml(),
                translation == null ? null : translation.getPullQuote(),
                MediaUrls.of(post.getImage()),
                translation == null ? null : translation.getImageAlt(),
                translation == null ? null : translation.getMetaTitle(),
                translation == null ? null : translation.getMetaDescription(),
                post.getPublishedAt(),
                post.isFeatured(),
                categoryView(post.getCategory(), locale, fallback),
                authorView(post.getAuthor(), locale, fallback));
    }

    private BlogViews.PostSummaryView toSummary(BlogPost post, String locale, String fallback) {
        BlogPostTranslation translation = Translations.pick(post.getTranslations(), locale, fallback);
        BlogViews.CategoryView category = categoryView(post.getCategory(), locale, fallback);
        TeamMember author = post.getAuthor();
        TeamMemberTranslation authorTranslation = author == null ? null
                : Translations.pick(author.getTranslations(), locale, fallback);
        return new BlogViews.PostSummaryView(
                post.getId(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getExcerpt(),
                MediaUrls.of(post.getImage()),
                category == null ? null : category.slug(),
                category == null ? null : category.name(),
                post.getPublishedAt(),
                post.isFeatured(),
                authorTranslation == null ? null : authorTranslation.getName());
    }

    private BlogViews.CategoryView categoryView(BlogCategory category, String locale, String fallback) {
        if (category == null) {
            return null;
        }
        BlogCategoryTranslation translation = Translations.pick(category.getTranslations(), locale, fallback);
        return new BlogViews.CategoryView(
                category.getCode(),
                translation == null ? null : translation.getSlug(),
                translation == null ? category.getCode() : translation.getName());
    }

    private BlogViews.AuthorView authorView(TeamMember author, String locale, String fallback) {
        if (author == null) {
            return null;
        }
        TeamMemberTranslation translation = Translations.pick(author.getTranslations(), locale, fallback);
        return new BlogViews.AuthorView(
                translation == null ? null : translation.getName(),
                translation == null ? null : translation.getRole(),
                MediaUrls.of(author.getPhoto()));
    }
}
