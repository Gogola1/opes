package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.ConsultationRequest;
import ge.opes.api.domain.ConsultationStatus;
import ge.opes.api.domain.ContactMessage;
import ge.opes.api.domain.ContactStatus;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.ConsultationRequestRepository;
import ge.opes.api.repository.ContactMessageRepository;
import ge.opes.api.security.SecurityUtils;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminInboxService {

    private final ConsultationRequestRepository consultations;
    private final ContactMessageRepository messages;
    private final AppUserRepository users;
    private final AuditService audit;

    public AdminInboxService(ConsultationRequestRepository consultations,
                             ContactMessageRepository messages,
                             AppUserRepository users,
                             AuditService audit) {
        this.consultations = consultations;
        this.messages = messages;
        this.users = users;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public PageResponse<AdminDtos.ConsultationView> consultations(String status, Pageable pageable) {
        Page<ConsultationRequest> page;
        if (status == null || status.isBlank()) {
            page = consultations.findAllByOrderByCreatedAtDesc(pageable);
        } else {
            ConsultationStatus parsed = AdminSupport.parseEnum(ConsultationStatus.class, status, null);
            page = consultations.findByStatusOrderByCreatedAtDesc(parsed, pageable);
        }
        return PageResponse.of(page, this::consultationView);
    }

    @Transactional(readOnly = true)
    public AdminDtos.ConsultationView consultation(Long id) {
        return consultationView(loadConsultation(id));
    }

    @Transactional
    public AdminDtos.ConsultationView updateConsultation(Long id, AdminDtos.InboxUpdate request) {
        ConsultationRequest requestEntity = loadConsultation(id);
        ConsultationStatus status = AdminSupport.parseEnum(ConsultationStatus.class, request.status(), null);
        if (status == null) {
            throw new BadRequestException("status is required");
        }
        requestEntity.setStatus(status);
        requestEntity.setInternalNote(AdminSupport.blankToNull(request.internalNote()));
        requestEntity.setProcessedBy(users.getReferenceById(SecurityUtils.currentUserId()));
        requestEntity.setProcessedAt(LocalDateTime.now(ZoneOffset.UTC));
        ConsultationRequest saved = consultations.save(requestEntity);
        audit.recordActor("consultation.updated", "consultation_request", id,
                Map.of("status", status.name().toLowerCase(Locale.ROOT)));
        return consultationView(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<AdminDtos.ContactView> messages(String status, Pageable pageable) {
        Page<ContactMessage> page;
        if (status == null || status.isBlank()) {
            page = messages.findAllByOrderByCreatedAtDesc(pageable);
        } else {
            ContactStatus parsed = AdminSupport.parseEnum(ContactStatus.class, status, null);
            page = messages.findByStatusOrderByCreatedAtDesc(parsed, pageable);
        }
        return PageResponse.of(page, this::contactView);
    }

    @Transactional(readOnly = true)
    public AdminDtos.ContactView message(Long id) {
        return contactView(loadMessage(id));
    }

    @Transactional
    public AdminDtos.ContactView updateMessage(Long id, AdminDtos.InboxUpdate request) {
        ContactMessage entity = loadMessage(id);
        ContactStatus status = AdminSupport.parseEnum(ContactStatus.class, request.status(), null);
        if (status == null) {
            throw new BadRequestException("status is required");
        }
        entity.setStatus(status);
        entity.setInternalNote(AdminSupport.blankToNull(request.internalNote()));
        ContactMessage saved = messages.save(entity);
        audit.recordActor("contact.updated", "contact_message", id,
                Map.of("status", status.name().toLowerCase(Locale.ROOT)));
        return contactView(saved);
    }

    private ConsultationRequest loadConsultation(Long id) {
        return consultations.findById(id)
                .orElseThrow(() -> new NotFoundException("Consultation request not found: " + id));
    }

    private ContactMessage loadMessage(Long id) {
        return messages.findById(id)
                .orElseThrow(() -> new NotFoundException("Contact message not found: " + id));
    }

    private AdminDtos.ConsultationView consultationView(ConsultationRequest entity) {
        return new AdminDtos.ConsultationView(
                entity.getId(),
                entity.getFullName(),
                entity.getCompany(),
                entity.getEmail(),
                entity.getPhone(),
                entity.getService() == null ? null : entity.getService().getId(),
                entity.getService() == null ? null : entity.getService().getCode(),
                entity.getPreferredDate(),
                entity.getPreferredTime(),
                entity.getMessage(),
                entity.getLocaleCode() == null ? null : entity.getLocaleCode().trim(),
                entity.getStatus().name().toLowerCase(Locale.ROOT),
                entity.getInternalNote(),
                entity.getProcessedBy() == null ? null : entity.getProcessedBy().getId(),
                entity.getProcessedAt(),
                entity.getSourcePage(),
                entity.getCreatedAt());
    }

    private AdminDtos.ContactView contactView(ContactMessage entity) {
        return new AdminDtos.ContactView(
                entity.getId(),
                entity.getName(),
                entity.getEmail(),
                entity.getCompany(),
                entity.getMessage(),
                entity.getLocaleCode() == null ? null : entity.getLocaleCode().trim(),
                entity.getStatus().name().toLowerCase(Locale.ROOT),
                entity.getInternalNote(),
                entity.getCreatedAt());
    }
}
