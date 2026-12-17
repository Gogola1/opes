package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.NewsPublicService;
import ge.opes.api.web.dto.NewsViews;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public/news")
public class PublicNewsController {

    private final NewsPublicService news;

    public PublicNewsController(NewsPublicService news) {
        this.news = news;
    }

    @GetMapping
    public PageResponse<NewsViews.NewsSummaryView> list(
            @RequestParam(required = false) String locale,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size) {
        return news.list(locale, type, PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    @GetMapping("/types")
    public List<NewsViews.TypeView> types(@RequestParam(required = false) String locale) {
        return news.types(locale);
    }

    @GetMapping("/{slug}")
    public NewsViews.NewsDetailView bySlug(@PathVariable String slug,
                                           @RequestParam(required = false) String locale) {
        return news.bySlug(slug, locale);
    }

    private static int clamp(int size) {
        return Math.min(Math.max(size, 1), 50);
    }
}
