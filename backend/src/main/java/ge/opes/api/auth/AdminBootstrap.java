package ge.opes.api.auth;

import ge.opes.api.audit.AuditService;
import ge.opes.api.config.OpesProperties;
import ge.opes.api.domain.AppUser;
import ge.opes.api.domain.Role;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.RoleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.Map;

@Component
public class AdminBootstrap implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrap.class);

    private final OpesProperties properties;
    private final AppUserRepository users;
    private final RoleRepository roles;
    private final PasswordEncoder passwordEncoder;
    private final AuditService audit;

    public AdminBootstrap(OpesProperties properties,
                          AppUserRepository users,
                          RoleRepository roles,
                          PasswordEncoder passwordEncoder,
                          AuditService audit) {
        this.properties = properties;
        this.users = users;
        this.roles = roles;
        this.passwordEncoder = passwordEncoder;
        this.audit = audit;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        String email = properties.security().admin().bootstrapEmail();
        String password = properties.security().admin().bootstrapPassword();
        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            return;
        }
        if (password.length() < 10) {
            log.error("Bootstrap admin skipped: OPES_ADMIN_PASSWORD must be at least 10 characters.");
            return;
        }
        String normalized = email.trim().toLowerCase(Locale.ROOT);
        if (users.existsByEmailIgnoreCase(normalized)) {
            return;
        }
        Role adminRole = roles.findByCode("admin")
                .orElseThrow(() -> new IllegalStateException("Role 'admin' missing from database"));
        AppUser user = new AppUser();
        user.setEmail(normalized);
        user.setFullName(properties.security().admin().bootstrapName());
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setRole(adminRole);
        user.setActive(true);
        users.save(user);
        audit.record(user, "admin.bootstrap", "user", user.getId().longValue(),
                Map.of("email", normalized));
        log.info("Bootstrap administrator account created: {}", normalized);
    }
}
