package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.ServiceItem;
import ge.opes.api.domain.ServiceItemKind;
import ge.opes.api.domain.ServiceItemTranslation;
import ge.opes.api.domain.ServiceOffering;
import ge.opes.api.domain.ServiceTranslation;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.ServiceRepository;
import ge.opes.api.web.dto.ServiceViews;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ServiceCatalogService {

    private final ServiceRepository services;
    private final LocaleService locales;

    public ServiceCatalogService(ServiceRepository services, LocaleService locales) {
        this.services = services;
        this.locales = locales;
    }

    @Transactional(readOnly = true)
    public List<ServiceViews.ServiceSummaryView> list(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        return services.findByStatusOrderBySortOrderAsc(ContentStatus.PUBLISHED).stream()
                .map(service -> toSummary(service, locale, fallback))
                .toList();
    }

    @Transactional(readOnly = true)
    public ServiceViews.ServiceDetailView bySlug(String slug, String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        ServiceOffering service = services.findByTranslationSlug(ContentStatus.PUBLISHED, locale, slug)
                .orElseThrow(() -> new NotFoundException("Service not found: " + slug));
        ServiceTranslation translation = Translations.pick(service.getTranslations(), locale, fallback);
        List<ServiceViews.GroupView> groups = java.util.Arrays.stream(ServiceItemKind.values())
                .map(kind -> new ServiceViews.GroupView(kind.name().toLowerCase(java.util.Locale.ROOT),
                        itemsOf(service, kind, locale, fallback)))
                .filter(group -> !group.items().isEmpty())
                .toList();
        return new ServiceViews.ServiceDetailView(
                service.getId(),
                service.getCode(),
                service.getNumber(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getEyebrow(),
                translation == null ? null : translation.getSummary(),
                translation == null ? null : translation.getLead(),
                MediaUrls.of(service.getImage()),
                translation == null ? null : translation.getImageAlt(),
                translation == null ? null : translation.getMetaTitle(),
                translation == null ? null : translation.getMetaDescription(),
                groups);
    }

    private ServiceViews.ServiceSummaryView toSummary(ServiceOffering service, String locale, String fallback) {
        ServiceTranslation translation = Translations.pick(service.getTranslations(), locale, fallback);
        return new ServiceViews.ServiceSummaryView(
                service.getId(),
                service.getCode(),
                service.getNumber(),
                translation == null ? null : translation.getSlug(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getEyebrow(),
                translation == null ? null : translation.getSummary(),
                MediaUrls.of(service.getImage()));
    }

    private List<ServiceViews.ItemView> itemsOf(ServiceOffering service, ServiceItemKind kind, String locale, String fallback) {
        return service.getItems().stream()
                .filter(item -> item.getKind() == kind)
                .map(item -> toItem(item, locale, fallback))
                .toList();
    }

    private ServiceViews.ItemView toItem(ServiceItem item, String locale, String fallback) {
        ServiceItemTranslation translation = Translations.pick(item.getTranslations(), locale, fallback);
        return new ServiceViews.ItemView(
                item.getNumber(),
                translation == null ? null : translation.getTitle(),
                translation == null ? null : translation.getText());
    }
}
