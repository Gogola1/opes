package ge.opes.api.admin;

import ge.opes.api.domain.AuditLog;
import ge.opes.api.domain.ConsultationStatus;
import ge.opes.api.domain.ContactStatus;
import ge.opes.api.repository.AuditLogRepository;
import ge.opes.api.repository.BlogPostRepository;
import ge.opes.api.repository.ConsultationRequestRepository;
import ge.opes.api.repository.ContactMessageRepository;
import ge.opes.api.repository.MediaRepository;
import ge.opes.api.repository.NewsItemRepository;
import ge.opes.api.repository.PageRepository;
import ge.opes.api.repository.ServiceRepository;
import ge.opes.api.repository.TeamMemberRepository;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminAuditService {

    private final AuditLogRepository audit;
    private final PageRepository pages;
    private final ServiceRepository services;
    private final TeamMemberRepository team;
    private final BlogPostRepository posts;
    private final NewsItemRepository news;
    private final MediaRepository media;
    private final ConsultationRequestRepository consultations;
    private final ContactMessageRepository messages;

    public AdminAuditService(AuditLogRepository audit,
                             PageRepository pages,
                             ServiceRepository services,
                             TeamMemberRepository team,
                             BlogPostRepository posts,
                             NewsItemRepository news,
                             MediaRepository media,
                             ConsultationRequestRepository consultations,
                             ContactMessageRepository messages) {
        this.audit = audit;
        this.pages = pages;
        this.services = services;
        this.team = team;
        this.posts = posts;
        this.news = news;
        this.media = media;
        this.consultations = consultations;
        this.messages = messages;
    }

    @Transactional(readOnly = true)
    public PageResponse<AdminDtos.AuditView> entries(Pageable pageable) {
        Page<AuditLog> page = audit.findAllByOrderByCreatedAtDesc(pageable);
        return PageResponse.of(page, entry -> new AdminDtos.AuditView(
                entry.getId(),
                entry.getUser() == null ? null : entry.getUser().getId(),
                entry.getUser() == null ? null : entry.getUser().getEmail(),
                entry.getAction(),
                entry.getEntityType(),
                entry.getEntityId(),
                entry.getDetails(),
                entry.getIpAddress(),
                entry.getCreatedAt()));
    }

    @Transactional(readOnly = true)
    public AdminDtos.StatsView stats() {
        return new AdminDtos.StatsView(
                pages.count(),
                services.count(),
                team.count(),
                posts.count(),
                news.count(),
                media.count(),
                consultations.countByStatus(ConsultationStatus.NEW),
                messages.countByStatus(ContactStatus.NEW));
    }
}
