package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.BlogPost;
import ge.opes.api.domain.BlogPostTranslation;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.BlogCategoryRepository;
import ge.opes.api.repository.BlogPostRepository;
import ge.opes.api.repository.TeamMemberRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminBlogService {

    private final BlogPostRepository posts;
    private final BlogCategoryRepository categories;
    private final TeamMemberRepository members;
    private final AdminSupport support;
    private final AuditService audit;

    public AdminBlogService(BlogPostRepository posts,
                            BlogCategoryRepository categories,
                            TeamMemberRepository members,
                            AdminSupport support,
                            AuditService audit) {
        this.posts = posts;
        this.categories = categories;
        this.members = members;
        this.support = support;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.BlogView> list() {
        return posts.findAllByOrderByCreatedAtDesc().stream().map(this::view).toList();
    }

    @Transactional(readOnly = true)
    public AdminDtos.BlogView get(Integer id) {
        return view(load(id));
    }

    @Transactional
    public AdminDtos.BlogView create(AdminDtos.BlogUpsert request) {
        BlogPost post = new BlogPost();
        apply(post, request);
        if (post.getStatus() == ContentStatus.PUBLISHED && post.getPublishedAt() == null) {
            post.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        BlogPost saved = posts.save(post);
        audit.recordActor("blog.created", "blog_post", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public AdminDtos.BlogView update(Integer id, AdminDtos.BlogUpsert request) {
        BlogPost post = load(id);
        apply(post, request);
        if (post.getStatus() == ContentStatus.PUBLISHED && post.getPublishedAt() == null) {
            post.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        BlogPost saved = posts.save(post);
        audit.recordActor("blog.updated", "blog_post", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public void delete(Integer id) {
        BlogPost post = load(id);
        posts.delete(post);
        audit.recordActor("blog.deleted", "blog_post", id.longValue(), null);
    }

    private void apply(BlogPost post, AdminDtos.BlogUpsert request) {
        post.setCategory(request.categoryId() == null ? null : categories.findById(request.categoryId())
                .orElseThrow(() -> new BadRequestException("Unknown blog category: " + request.categoryId())));
        post.setAuthor(request.authorId() == null ? null : members.findById(request.authorId())
                .orElseThrow(() -> new BadRequestException("Unknown author: " + request.authorId())));
        post.setImage(support.image(request.imageId()));
        post.setStatus(AdminSupport.parseEnum(ContentStatus.class, request.status(), ContentStatus.DRAFT));
        post.setFeatured(request.featured() != null && request.featured());
        if (request.publishedAt() != null) {
            post.setPublishedAt(request.publishedAt());
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach(this::validateTranslation);
            post.getTranslations().clear();
            post.getTranslations().putAll(request.translations());
        } else if (post.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
    }

    private void validateTranslation(String locale, BlogPostTranslation translation) {
        if (translation == null) {
            throw new BadRequestException("Translation for " + locale + " is empty");
        }
        AdminSupport.requireText(translation.getSlug(), "slug[" + locale + "]");
        AdminSupport.requireText(translation.getTitle(), "title[" + locale + "]");
    }

    private BlogPost load(Integer id) {
        return posts.findById(id).orElseThrow(() -> new NotFoundException("Blog post not found: " + id));
    }

    private AdminDtos.BlogView view(BlogPost post) {
        return new AdminDtos.BlogView(
                post.getId(),
                post.getStatus().name().toLowerCase(Locale.ROOT),
                post.isFeatured(),
                post.getPublishedAt(),
                post.getCategory() == null ? null : post.getCategory().getId(),
                post.getAuthor() == null ? null : post.getAuthor().getId(),
                post.getImage() == null ? null : post.getImage().getId(),
                post.getUpdatedAt(),
                new LinkedHashMap<>(post.getTranslations()));
    }
}
