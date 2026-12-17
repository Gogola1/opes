package ge.opes.api.auth;

import ge.opes.api.audit.AuditService;
import ge.opes.api.config.OpesProperties;
import ge.opes.api.config.WebConfig;
import ge.opes.api.domain.AppUser;
import ge.opes.api.domain.RefreshToken;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.RefreshTokenRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Locale;
import java.util.Map;

@Service
public class AuthService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final AppUserRepository users;
    private final RefreshTokenRepository refreshTokens;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder jwtEncoder;
    private final OpesProperties properties;
    private final AuditService audit;

    public AuthService(AppUserRepository users,
                       RefreshTokenRepository refreshTokens,
                       PasswordEncoder passwordEncoder,
                       JwtEncoder jwtEncoder,
                       OpesProperties properties,
                       AuditService audit) {
        this.users = users;
        this.refreshTokens = refreshTokens;
        this.passwordEncoder = passwordEncoder;
        this.jwtEncoder = jwtEncoder;
        this.properties = properties;
        this.audit = audit;
    }

    public AuthDtos.TokenResponse login(AuthDtos.LoginRequest request, HttpServletRequest http) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        AppUser user = users.findByEmailIgnoreCase(email).orElse(null);
        if (user == null || !user.isActive() || !passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            audit.record(user, "auth.login_failed", "user", user == null ? null : user.getId().longValue(),
                    Map.of("email", email), http);
            throw new BadCredentialsException("Invalid email or password.");
        }
        user.setLastLoginAt(LocalDateTime.now(ZoneOffset.UTC));
        users.save(user);
        AuthDtos.TokenResponse response = issueTokens(user, http);
        audit.record(user, "auth.login", "user", user.getId().longValue(),
                Map.of("role", user.getRole().getCode()), http);
        return response;
    }

    @Transactional
    public AuthDtos.TokenResponse refresh(AuthDtos.RefreshRequest request, HttpServletRequest http) {
        String hash = sha256Hex(request.refreshToken());
        RefreshToken stored = refreshTokens.findByTokenHash(hash)
                .orElseThrow(() -> new BadCredentialsException("Refresh token is invalid or expired."));
        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);
        if (stored.getRevokedAt() != null) {
            refreshTokens.revokeAllForUser(stored.getUser().getId(), now);
            throw new BadCredentialsException("Refresh token has already been used.");
        }
        if (stored.getExpiresAt().isBefore(now) || !stored.getUser().isActive()) {
            throw new BadCredentialsException("Refresh token is invalid or expired.");
        }
        stored.setRevokedAt(now);
        refreshTokens.save(stored);
        AppUser user = stored.getUser();
        AuthDtos.TokenResponse response = issueTokens(user, http);
        audit.record(user, "auth.refresh", "user", user.getId().longValue(), null, http);
        return response;
    }

    @Transactional
    public void logout(AuthDtos.RefreshRequest request, HttpServletRequest http) {
        String hash = sha256Hex(request.refreshToken());
        refreshTokens.findByTokenHash(hash).ifPresent(token -> {
            if (token.getRevokedAt() == null) {
                token.setRevokedAt(LocalDateTime.now(ZoneOffset.UTC));
                refreshTokens.save(token);
                audit.record(token.getUser(), "auth.logout", "user", token.getUser().getId().longValue(), null, http);
            }
        });
    }

    @Transactional(readOnly = true)
    public AuthDtos.UserView profile(Integer userId) {
        AppUser user = users.findById(userId)
                .orElseThrow(() -> new BadCredentialsException("Account no longer exists."));
        return view(user);
    }

    @Transactional
    public void changePassword(Integer userId, AuthDtos.PasswordChange request, HttpServletRequest http) {
        AppUser user = users.findById(userId)
                .orElseThrow(() -> new BadCredentialsException("Account no longer exists."));
        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw new BadCredentialsException("Current password is incorrect.");
        }
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        users.save(user);
        refreshTokens.revokeAllForUser(user.getId(), LocalDateTime.now(ZoneOffset.UTC));
        audit.record(user, "auth.password_changed", "user", user.getId().longValue(), null, http);
    }

    private AuthDtos.TokenResponse issueTokens(AppUser user, HttpServletRequest http) {
        String accessToken = createAccessToken(user);
        String refreshToken = createRefreshToken(user, http);
        long expiresIn = properties.security().jwt().accessTokenTtl().toSeconds();
        return new AuthDtos.TokenResponse(accessToken, refreshToken, "Bearer", expiresIn, view(user));
    }

    private String createAccessToken(AppUser user) {
        Duration ttl = properties.security().jwt().accessTokenTtl();
        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(properties.security().jwt().issuer())
                .issuedAt(now.toInstant(ZoneOffset.UTC))
                .expiresAt(now.plus(ttl).toInstant(ZoneOffset.UTC))
                .subject(String.valueOf(user.getId()))
                .claim("email", user.getEmail())
                .claim("name", user.getFullName())
                .claim("role", user.getRole().getCode())
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }

    private String createRefreshToken(AppUser user, HttpServletRequest http) {
        byte[] bytes = new byte[48];
        RANDOM.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        RefreshToken token = new RefreshToken();
        token.setUser(user);
        token.setTokenHash(sha256Hex(raw));
        token.setExpiresAt(LocalDateTime.now(ZoneOffset.UTC)
                .plus(properties.security().jwt().refreshTokenTtl()));
        token.setIpAddress(trimTo(WebConfig.clientIp(http), 45));
        token.setUserAgent(trimTo(http.getHeader("User-Agent"), 400));
        refreshTokens.save(token);
        return raw;
    }

    private static AuthDtos.UserView view(AppUser user) {
        return new AuthDtos.UserView(user.getId(), user.getEmail(), user.getFullName(), user.getRole().getCode());
    }

    static String sha256Hex(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(digest.digest(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    private static String trimTo(String value, int max) {
        if (value == null) {
            return null;
        }
        return value.length() <= max ? value : value.substring(0, max);
    }
}
