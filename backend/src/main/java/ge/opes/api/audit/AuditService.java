package ge.opes.api.audit;

import ge.opes.api.config.WebConfig;
import ge.opes.api.domain.AppUser;
import ge.opes.api.domain.AuditLog;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.AuditLogRepository;
import ge.opes.api.security.SecurityUtils;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import tools.jackson.databind.ObjectMapper;

import java.util.Map;

@Service
public class AuditService {

    private final AuditLogRepository repository;
    private final AppUserRepository users;
    private final ObjectMapper objectMapper;

    public AuditService(AuditLogRepository repository, AppUserRepository users, ObjectMapper objectMapper) {
        this.repository = repository;
        this.users = users;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public void record(AppUser user, String action, String entityType, Long entityId,
                       Map<String, Object> details, HttpServletRequest request) {
        AuditLog entry = new AuditLog();
        entry.setUser(user);
        entry.setAction(action);
        entry.setEntityType(entityType);
        entry.setEntityId(entityId);
        entry.setDetails(serialize(details));
        if (request != null) {
            entry.setIpAddress(trimTo(WebConfig.clientIp(request), 45));
            entry.setUserAgent(trimTo(request.getHeader("User-Agent"), 400));
        }
        repository.save(entry);
    }

    public void record(AppUser user, String action, String entityType, Long entityId, Map<String, Object> details) {
        record(user, action, entityType, entityId, details, null);
    }

    public void recordActor(String action, String entityType, Long entityId, Map<String, Object> details) {
        AppUser actor = null;
        try {
            actor = users.getReferenceById(SecurityUtils.currentUserId());
        } catch (RuntimeException ignored) {
            // anonymous or malformed principal; record without a user
        }
        record(actor, action, entityType, entityId, details, currentRequest());
    }

    private static HttpServletRequest currentRequest() {
        if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes attributes) {
            return attributes.getRequest();
        }
        return null;
    }

    private String serialize(Map<String, Object> details) {
        if (details == null || details.isEmpty()) {
            return null;
        }
        return objectMapper.writeValueAsString(details);
    }

    private static String trimTo(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() <= max ? value : value.substring(0, max);
    }
}
