package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.AppUser;
import ge.opes.api.domain.Role;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.RefreshTokenRepository;
import ge.opes.api.repository.RoleRepository;
import ge.opes.api.security.SecurityUtils;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminUserService {

    private static final int MIN_PASSWORD = 10;

    private final AppUserRepository users;
    private final RoleRepository roles;
    private final RefreshTokenRepository refreshTokens;
    private final PasswordEncoder passwordEncoder;
    private final AuditService audit;

    public AdminUserService(AppUserRepository users,
                            RoleRepository roles,
                            RefreshTokenRepository refreshTokens,
                            PasswordEncoder passwordEncoder,
                            AuditService audit) {
        this.users = users;
        this.roles = roles;
        this.refreshTokens = refreshTokens;
        this.passwordEncoder = passwordEncoder;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.UserView> list() {
        return users.findAllByOrderByCreatedAtAsc().stream().map(this::view).toList();
    }

    @Transactional
    public AdminDtos.UserView create(AdminDtos.UserCreate request) {
        String email = AdminSupport.requireText(request.email(), "email").toLowerCase(Locale.ROOT);
        if (!email.contains("@")) {
            throw new BadRequestException("A valid email address is required");
        }
        if (users.existsByEmailIgnoreCase(email)) {
            throw new BadRequestException("An account with this email already exists");
        }
        validatePassword(request.password());
        Role role = requireRole(request.roleCode());
        AppUser user = new AppUser();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setFullName(AdminSupport.requireText(request.fullName(), "fullName"));
        user.setRole(role);
        user.setActive(true);
        AppUser saved = users.save(user);
        audit.recordActor("user.created", "user", saved.getId().longValue(),
                Map.of("email", email, "role", role.getCode()));
        return view(saved);
    }

    @Transactional
    public AdminDtos.UserView update(Integer id, AdminDtos.UserUpdate request) {
        AppUser user = load(id);
        Role newRole = request.roleCode() == null || request.roleCode().isBlank()
                ? user.getRole()
                : requireRole(request.roleCode());
        boolean newActive = request.active() == null ? user.isActive() : request.active();
        boolean self = id.equals(SecurityUtils.currentUserId());
        if (self && (!newActive || !"admin".equals(newRole.getCode()))) {
            throw new BadRequestException("You cannot deactivate or demote your own account");
        }
        boolean losingAdmin = "admin".equals(user.getRole().getCode())
                && (!"admin".equals(newRole.getCode()) || !newActive);
        if (losingAdmin && users.countByRoleCodeAndActiveTrue("admin") <= 1) {
            throw new BadRequestException("At least one active administrator must remain");
        }
        if (request.fullName() != null) {
            user.setFullName(AdminSupport.requireText(request.fullName(), "fullName"));
        }
        user.setRole(newRole);
        user.setActive(newActive);
        if (!newActive) {
            refreshTokens.revokeAllForUser(user.getId(), LocalDateTime.now(ZoneOffset.UTC));
        }
        AppUser saved = users.save(user);
        audit.recordActor("user.updated", "user", saved.getId().longValue(),
                Map.of("email", saved.getEmail(), "role", saved.getRole().getCode(), "active", newActive));
        return view(saved);
    }

    @Transactional
    public void setPassword(Integer id, AdminDtos.UserPassword request) {
        validatePassword(request.password());
        AppUser user = load(id);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        users.save(user);
        refreshTokens.revokeAllForUser(user.getId(), LocalDateTime.now(ZoneOffset.UTC));
        audit.recordActor("user.password_reset", "user", id.longValue(),
                Map.of("email", user.getEmail()));
    }

    private AppUser load(Integer id) {
        return users.findById(id).orElseThrow(() -> new NotFoundException("User not found: " + id));
    }

    private Role requireRole(String roleCode) {
        String code = AdminSupport.requireText(roleCode, "roleCode").toLowerCase(Locale.ROOT);
        return roles.findByCode(code)
                .orElseThrow(() -> new BadRequestException("Unknown role: " + code));
    }

    private static void validatePassword(String password) {
        if (password == null || password.length() < MIN_PASSWORD) {
            throw new BadRequestException("Password must be at least " + MIN_PASSWORD + " characters");
        }
    }

    private AdminDtos.UserView view(AppUser user) {
        return new AdminDtos.UserView(
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().getCode(),
                user.isActive(),
                user.getLastLoginAt(),
                user.getCreatedAt());
    }
}
