package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.NewsItem;
import ge.opes.api.domain.NewsItemTranslation;
import ge.opes.api.domain.NewsType;
import ge.opes.api.domain.NewsTypeTranslation;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.NewsItemRepository;
import ge.opes.api.repository.NewsTypeRepository;
import ge.opes.api.web.dto.NewsViews;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NewsPublicService {

    private final NewsItemRepository items;
    private final NewsTypeRepository types;
    private final LocaleService locales;

    public NewsPublicService(NewsItemRepository items, NewsTypeRepository types, LocaleService locales) {
        this.items = items;
        this.types = types;
        this.locales = locales;
    }

    @Transactional(readOnly = true)
    public List<NewsViews.TypeView> types(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        return types.findAllByOrderBySortOrderAsc().stream()
                .map(type -> {
                    NewsTypeTranslation translation = Translations.pick(type.getTranslations(), locale, fallback);
                    return new NewsViews.TypeView(type.getCode(),
                            translation == null ? type.getCode() : translation.getName());
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public PageResponse<NewsViews.NewsSummaryView> list(String requestedLocale, String typeCode, Pageable pageable) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        Page<NewsItem> page;
        if (typeCode == null || typeCode.isBlank()) {
            page = items.findByStatusOrderByPublishedOnDesc(ContentStatus.PUBLISHED, pageable);
        } else {
            NewsType type = types.findByCode(typeCode)
                    .orElseThrow(() -> new NotFoundException("News type not found: " + typeCode));
            page = items.findByStatusAndNewsTypeIdOrderByPublishedOnDesc(
                    ContentStatus.PUBLISHED, type.getId(), pageable);
        }
        return PageResponse.of(page, item -> toSummary(item, locale, fallback));
    }

    @Transactional(readOnly = true)
    public NewsViews.NewsDetailView bySlug(String slug, String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        NewsItem item = items.findByTranslationSlug(ContentStatus.PUBLISHED, locale, slug)
                .orElseThrow(() -> new NotFoundException("News item not found: " + slug));
        NewsItemTranslation translation = Translations.pick(item.getTranslations(), locale, fallback);
        NewsType type = item.getNewsType();
        NewsTypeTranslation typeTranslation = type == null ? null
                : Translations.pick(type.getTranslations(), locale, fallback);
        return new NewsViews.NewsDetailView(
                item.getId(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getExcerpt(),
                translation == null ? null : translation.getBodyHtml(),
                type == null ? null : type.getCode(),
                typeTranslation == null ? (type == null ? null : type.getCode()) : typeTranslation.getName(),
                MediaUrls.of(item.getImage()),
                translation == null ? null : translation.getImageAlt(),
                item.getPublishedOn(),
                item.getVideoUrl(),
                item.getVideoDuration(),
                item.isFeatured(),
                translation == null ? null : translation.getMetaTitle(),
                translation == null ? null : translation.getMetaDescription());
    }

    private NewsViews.NewsSummaryView toSummary(NewsItem item, String locale, String fallback) {
        NewsItemTranslation translation = Translations.pick(item.getTranslations(), locale, fallback);
        NewsType type = item.getNewsType();
        NewsTypeTranslation typeTranslation = type == null ? null
                : Translations.pick(type.getTranslations(), locale, fallback);
        return new NewsViews.NewsSummaryView(
                item.getId(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getExcerpt(),
                type == null ? null : type.getCode(),
                typeTranslation == null ? (type == null ? null : type.getCode()) : typeTranslation.getName(),
                MediaUrls.of(item.getImage()),
                item.getPublishedOn(),
                item.getVideoUrl(),
                item.getVideoDuration(),
                item.isFeatured());
    }
}
