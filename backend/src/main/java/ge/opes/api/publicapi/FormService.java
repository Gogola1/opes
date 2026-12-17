package ge.opes.api.publicapi;

import ge.opes.api.audit.AuditService;
import ge.opes.api.config.WebConfig;
import ge.opes.api.content.LocaleService;
import ge.opes.api.domain.ConsultationRequest;
import ge.opes.api.domain.ConsultationStatus;
import ge.opes.api.domain.ContactMessage;
import ge.opes.api.domain.ContactStatus;
import ge.opes.api.domain.ServiceOffering;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.repository.ConsultationRequestRepository;
import ge.opes.api.repository.ContactMessageRepository;
import ge.opes.api.repository.ServiceRepository;
import ge.opes.api.web.dto.FormDtos;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.Map;

@Service
public class FormService {

    private final ConsultationRequestRepository consultations;
    private final ContactMessageRepository messages;
    private final ServiceRepository services;
    private final LocaleService locales;
    private final AuditService audit;

    public FormService(ConsultationRequestRepository consultations,
                       ContactMessageRepository messages,
                       ServiceRepository services,
                       LocaleService locales,
                       AuditService audit) {
        this.consultations = consultations;
        this.messages = messages;
        this.services = services;
        this.locales = locales;
        this.audit = audit;
    }

    @Transactional
    public FormDtos.Receipt submitConsultation(FormDtos.ConsultationForm form, HttpServletRequest http) {
        String locale = locales.resolve(form.locale());
        ServiceOffering service = null;
        if (form.serviceId() != null) {
            service = services.findById(form.serviceId())
                    .orElseThrow(() -> new BadRequestException("Unknown service: " + form.serviceId()));
        }
        ConsultationRequest request = new ConsultationRequest();
        request.setFullName(form.fullName().trim());
        request.setCompany(blankToNull(form.company()));
        request.setEmail(form.email().trim().toLowerCase(Locale.ROOT));
        request.setPhone(form.phone().trim());
        request.setService(service);
        request.setPreferredDate(form.preferredDate());
        request.setPreferredTime(form.preferredTime().trim());
        request.setMessage(blankToNull(form.message()));
        request.setLocaleCode(locale);
        request.setStatus(ConsultationStatus.NEW);
        request.setSourcePage(blankToNull(form.sourcePage()));
        request.setIpAddress(trimTo(WebConfig.clientIp(http), 45));
        request.setUserAgent(trimTo(http.getHeader("User-Agent"), 400));
        consultations.save(request);
        audit.record(null, "consultation.submitted", "consultation_request", request.getId(),
                Map.of("locale", locale), http);
        return new FormDtos.Receipt(request.getId(), "new");
    }

    @Transactional
    public FormDtos.Receipt submitContact(FormDtos.ContactForm form, HttpServletRequest http) {
        String locale = locales.resolve(form.locale());
        ContactMessage message = new ContactMessage();
        message.setName(form.name().trim());
        message.setEmail(form.email().trim().toLowerCase(Locale.ROOT));
        message.setCompany(blankToNull(form.company()));
        message.setMessage(form.message().trim());
        message.setLocaleCode(locale);
        message.setStatus(ContactStatus.NEW);
        message.setIpAddress(trimTo(WebConfig.clientIp(http), 45));
        message.setUserAgent(trimTo(http.getHeader("User-Agent"), 400));
        messages.save(message);
        audit.record(null, "contact.submitted", "contact_message", message.getId(),
                Map.of("locale", locale), http);
        return new FormDtos.Receipt(message.getId(), "new");
    }

    private static String blankToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private static String trimTo(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() <= max ? value : value.substring(0, max);
    }
}
