package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.ServiceCatalogService;
import ge.opes.api.web.dto.ServiceViews;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public/services")
public class PublicServiceController {

    private final ServiceCatalogService services;

    public PublicServiceController(ServiceCatalogService services) {
        this.services = services;
    }

    @GetMapping
    public List<ServiceViews.ServiceSummaryView> list(@RequestParam(required = false) String locale) {
        return services.list(locale);
    }

    @GetMapping("/{slug}")
    public ServiceViews.ServiceDetailView bySlug(@PathVariable String slug,
                                                 @RequestParam(required = false) String locale) {
        return services.bySlug(slug, locale);
    }
}
