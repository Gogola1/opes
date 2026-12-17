package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.SiteService;
import ge.opes.api.web.dto.SiteViews;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public")
public class PublicSiteController {

    private final SiteService site;

    public PublicSiteController(SiteService site) {
        this.site = site;
    }

    @GetMapping("/locales")
    public List<SiteViews.LocaleView> locales() {
        return site.locales();
    }

    @GetMapping("/settings")
    public SiteViews.SettingsView settings(@RequestParam(required = false) String locale) {
        return site.settings(locale);
    }

    @GetMapping("/navigation")
    public List<SiteViews.NavigationItemView> navigation(@RequestParam(required = false) String locale) {
        return site.navigation(locale);
    }

    @GetMapping("/ui")
    public SiteViews.UiStringsView ui(@RequestParam(required = false) String locale) {
        return site.uiStrings(locale);
    }

    @GetMapping("/redirects")
    public List<SiteViews.RedirectView> redirects() {
        return site.redirects();
    }
}
