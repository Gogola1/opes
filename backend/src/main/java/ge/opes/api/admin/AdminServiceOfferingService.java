package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.ServiceItem;
import ge.opes.api.domain.ServiceItemKind;
import ge.opes.api.domain.ServiceOffering;
import ge.opes.api.domain.ServiceTranslation;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.ServiceRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminServiceOfferingService {

    private final ServiceRepository services;
    private final AdminSupport support;
    private final AuditService audit;

    public AdminServiceOfferingService(ServiceRepository services, AdminSupport support, AuditService audit) {
        this.services = services;
        this.support = support;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.ServiceView> list() {
        return services.findAllByOrderBySortOrderAsc().stream().map(this::view).toList();
    }

    @Transactional(readOnly = true)
    public AdminDtos.ServiceView get(Integer id) {
        return view(load(id));
    }

    @Transactional
    public AdminDtos.ServiceView create(AdminDtos.ServiceUpsert request) {
        ServiceOffering service = new ServiceOffering();
        service.setCode(AdminSupport.requireText(request.code(), "code"));
        apply(service, request);
        if (service.getStatus() == ContentStatus.PUBLISHED && service.getPublishedAt() == null) {
            service.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        ServiceOffering saved = services.save(service);
        audit.recordActor("service.created", "service", saved.getId().longValue(), Map.of("code", saved.getCode()));
        return view(saved);
    }

    @Transactional
    public AdminDtos.ServiceView update(Integer id, AdminDtos.ServiceUpsert request) {
        ServiceOffering service = load(id);
        apply(service, request);
        if (service.getStatus() == ContentStatus.PUBLISHED && service.getPublishedAt() == null) {
            service.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        ServiceOffering saved = services.save(service);
        audit.recordActor("service.updated", "service", saved.getId().longValue(), Map.of("code", saved.getCode()));
        return view(saved);
    }

    @Transactional
    public void delete(Integer id) {
        ServiceOffering service = load(id);
        services.delete(service);
        audit.recordActor("service.deleted", "service", id.longValue(), Map.of("code", service.getCode()));
    }

    private void apply(ServiceOffering service, AdminDtos.ServiceUpsert request) {
        service.setNumber(AdminSupport.requireText(request.number(), "number"));
        service.setImage(support.image(request.imageId()));
        service.setStatus(AdminSupport.parseEnum(ContentStatus.class, request.status(), ContentStatus.DRAFT));
        if (request.sortOrder() != null) {
            service.setSortOrder(request.sortOrder());
        }
        if (request.publishedAt() != null) {
            service.setPublishedAt(request.publishedAt());
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach(this::validateTranslation);
            service.getTranslations().clear();
            service.getTranslations().putAll(request.translations());
        } else if (service.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
        if (request.items() != null) {
            applyItems(service, request.items());
        }
    }

    private void validateTranslation(String locale, ServiceTranslation translation) {
        if (translation == null) {
            throw new BadRequestException("Translation for " + locale + " is empty");
        }
        AdminSupport.requireText(translation.getSlug(), "slug[" + locale + "]");
        AdminSupport.requireText(translation.getTitle(), "title[" + locale + "]");
    }

    private void applyItems(ServiceOffering service, List<AdminDtos.ServiceItemUpsert> specs) {
        Map<Integer, ServiceItem> existing = new LinkedHashMap<>();
        for (ServiceItem item : service.getItems()) {
            existing.put(item.getId(), item);
        }
        List<ServiceItem> next = new ArrayList<>();
        int index = 0;
        for (AdminDtos.ServiceItemUpsert spec : specs) {
            ServiceItem item;
            if (spec.id() == null) {
                item = new ServiceItem();
            } else {
                item = existing.remove(spec.id());
                if (item == null) {
                    throw new BadRequestException("Unknown service item: " + spec.id());
                }
            }
            item.setService(service);
            item.setKind(AdminSupport.parseEnum(ServiceItemKind.class, spec.kind(), null));
            if (item.getKind() == null) {
                throw new BadRequestException("Service item kind is required");
            }
            item.setNumber(AdminSupport.blankToNull(spec.number()));
            item.setSortOrder(spec.sortOrder() == null ? index : spec.sortOrder());
            if (spec.translations() != null) {
                item.getTranslations().clear();
                item.getTranslations().putAll(spec.translations());
            }
            next.add(item);
            index++;
        }
        service.getItems().clear();
        service.getItems().addAll(next);
    }

    private ServiceOffering load(Integer id) {
        return services.findById(id).orElseThrow(() -> new NotFoundException("Service not found: " + id));
    }

    private AdminDtos.ServiceView view(ServiceOffering service) {
        return new AdminDtos.ServiceView(
                service.getId(),
                service.getCode(),
                service.getNumber(),
                service.getStatus().name().toLowerCase(Locale.ROOT),
                service.getSortOrder(),
                service.getPublishedAt(),
                service.getImage() == null ? null : service.getImage().getId(),
                service.getUpdatedAt(),
                new LinkedHashMap<>(service.getTranslations()),
                service.getItems().stream()
                        .map(item -> new AdminDtos.ServiceItemView(
                                item.getId(),
                                item.getKind().name().toLowerCase(Locale.ROOT),
                                item.getNumber(),
                                item.getSortOrder(),
                                new LinkedHashMap<>(item.getTranslations())))
                        .toList());
    }
}
