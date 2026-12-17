package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.BlogPublicService;
import ge.opes.api.web.dto.BlogViews;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public/blog")
public class PublicBlogController {

    private final BlogPublicService blog;

    public PublicBlogController(BlogPublicService blog) {
        this.blog = blog;
    }

    @GetMapping
    public PageResponse<BlogViews.PostSummaryView> list(
            @RequestParam(required = false) String locale,
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size) {
        return blog.list(locale, category, PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    @GetMapping("/categories")
    public List<BlogViews.CategoryView> categories(@RequestParam(required = false) String locale) {
        return blog.categories(locale);
    }

    @GetMapping("/{slug}")
    public BlogViews.PostDetailView bySlug(@PathVariable String slug,
                                           @RequestParam(required = false) String locale) {
        return blog.bySlug(slug, locale);
    }

    private static int clamp(int size) {
        return Math.min(Math.max(size, 1), 50);
    }
}
