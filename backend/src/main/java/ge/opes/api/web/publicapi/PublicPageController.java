package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.PagePublicService;
import ge.opes.api.web.dto.PageViews;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public/pages")
public class PublicPageController {

    private final PagePublicService pages;

    public PublicPageController(PagePublicService pages) {
        this.pages = pages;
    }

    @GetMapping("/{code}")
    public PageViews.PageView byCode(@PathVariable String code,
                                     @RequestParam(required = false) String locale) {
        return pages.byCode(code, locale);
    }

    @GetMapping("/by-slug/{slug}")
    public PageViews.PageView bySlug(@PathVariable String slug,
                                     @RequestParam(required = false) String locale) {
        return pages.bySlug(slug, locale);
    }
}
