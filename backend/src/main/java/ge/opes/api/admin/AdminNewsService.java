package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.NewsItem;
import ge.opes.api.domain.NewsItemTranslation;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.NewsItemRepository;
import ge.opes.api.repository.NewsTypeRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;

@Service
public class AdminNewsService {

    private final NewsItemRepository items;
    private final NewsTypeRepository types;
    private final AdminSupport support;
    private final AuditService audit;

    public AdminNewsService(NewsItemRepository items,
                            NewsTypeRepository types,
                            AdminSupport support,
                            AuditService audit) {
        this.items = items;
        this.types = types;
        this.support = support;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.NewsView> list() {
        return items.findAllByOrderByPublishedOnDesc().stream().map(this::view).toList();
    }

    @Transactional(readOnly = true)
    public AdminDtos.NewsView get(Integer id) {
        return view(load(id));
    }

    @Transactional
    public AdminDtos.NewsView create(AdminDtos.NewsUpsert request) {
        NewsItem item = new NewsItem();
        apply(item, request);
        NewsItem saved = items.save(item);
        audit.recordActor("news.created", "news_item", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public AdminDtos.NewsView update(Integer id, AdminDtos.NewsUpsert request) {
        NewsItem item = load(id);
        apply(item, request);
        NewsItem saved = items.save(item);
        audit.recordActor("news.updated", "news_item", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public void delete(Integer id) {
        NewsItem item = load(id);
        items.delete(item);
        audit.recordActor("news.deleted", "news_item", id.longValue(), null);
    }

    private void apply(NewsItem item, AdminDtos.NewsUpsert request) {
        if (request.newsTypeId() == null) {
            throw new BadRequestException("newsTypeId is required");
        }
        item.setNewsType(types.findById(request.newsTypeId())
                .orElseThrow(() -> new BadRequestException("Unknown news type: " + request.newsTypeId())));
        item.setImage(support.image(request.imageId()));
        item.setPublishedOn(request.publishedOn() == null ? LocalDate.now() : request.publishedOn());
        item.setVideoUrl(AdminSupport.blankToNull(request.videoUrl()));
        item.setVideoDuration(AdminSupport.blankToNull(request.videoDuration()));
        item.setStatus(AdminSupport.parseEnum(ContentStatus.class, request.status(), ContentStatus.DRAFT));
        item.setFeatured(request.featured() != null && request.featured());
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach(this::validateTranslation);
            item.getTranslations().clear();
            item.getTranslations().putAll(request.translations());
        } else if (item.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
    }

    private void validateTranslation(String locale, NewsItemTranslation translation) {
        if (translation == null) {
            throw new BadRequestException("Translation for " + locale + " is empty");
        }
        AdminSupport.requireText(translation.getSlug(), "slug[" + locale + "]");
        AdminSupport.requireText(translation.getTitle(), "title[" + locale + "]");
    }

    private NewsItem load(Integer id) {
        return items.findById(id).orElseThrow(() -> new NotFoundException("News item not found: " + id));
    }

    private AdminDtos.NewsView view(NewsItem item) {
        return new AdminDtos.NewsView(
                item.getId(),
                item.getStatus().name().toLowerCase(Locale.ROOT),
                item.isFeatured(),
                item.getPublishedOn(),
                item.getNewsType() == null ? null : item.getNewsType().getId(),
                item.getImage() == null ? null : item.getImage().getId(),
                item.getVideoUrl(),
                item.getVideoDuration(),
                item.getUpdatedAt(),
                new LinkedHashMap<>(item.getTranslations()));
    }
}
