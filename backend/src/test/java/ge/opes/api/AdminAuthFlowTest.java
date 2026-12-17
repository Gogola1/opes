package ge.opes.api;

import ge.opes.api.domain.AppUser;
import ge.opes.api.domain.Role;
import ge.opes.api.repository.AppUserRepository;
import ge.opes.api.repository.AuditLogRepository;
import ge.opes.api.repository.RoleRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("local")
class AdminAuthFlowTest {

    private static final String EMAIL = "smoke-admin@opes.local";
    private static final String PASSWORD = "SmokeTestPass123";

    @Value("${local.server.port}")
    private int port;

    @Autowired
    private AppUserRepository users;

    @Autowired
    private RoleRepository roles;

    @Autowired
    private AuditLogRepository auditLog;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private final ObjectMapper mapper = new ObjectMapper();
    private final HttpClient client = HttpClient.newHttpClient();

    @BeforeEach
    void createAdmin() {
        removeAdmin();
        Role admin = roles.findByCode("admin").orElseThrow();
        AppUser user = new AppUser();
        user.setEmail(EMAIL);
        user.setPasswordHash(passwordEncoder.encode(PASSWORD));
        user.setFullName("Smoke Administrator");
        user.setRole(admin);
        user.setActive(true);
        users.save(user);
    }

    @AfterEach
    void removeAdmin() {
        users.findByEmailIgnoreCase(EMAIL).ifPresent(users::delete);
    }

    @Test
    void loginRefreshLogoutAndAdminMutation() throws Exception {
        assertThat(get("/api/admin/pages", null).statusCode()).isEqualTo(401);

        JsonNode login = mapper.readTree(post("/api/admin/auth/login",
                mapper.writeValueAsString(Map.of("email", EMAIL, "password", PASSWORD)), null).body());
        String access = login.get("accessToken").asText();
        String refresh = login.get("refreshToken").asText();
        assertThat(access).isNotBlank();
        assertThat(login.get("user").get("role").asText()).isEqualTo("admin");

        JsonNode me = mapper.readTree(get("/api/admin/auth/me", access).body());
        assertThat(me.get("email").asText()).isEqualTo(EMAIL);

        HttpResponse<String> pages = get("/api/admin/pages", access);
        assertThat(pages.statusCode()).isEqualTo(200);
        assertThat(mapper.readTree(pages.body()).size()).isGreaterThanOrEqualTo(6);

        assertThat(get("/api/admin/stats", access).statusCode()).isEqualTo(200);
        assertThat(get("/api/admin/users", access).statusCode()).isEqualTo(200);
        assertThat(get("/api/admin/inbox/consultations", access).statusCode()).isEqualTo(200);

        String uiPayload = mapper.writeValueAsString(Map.of(
                "scope", "common", "key", "test.smoke", "locale", "en", "value", "ok"));
        HttpResponse<String> uiCreated = put("/api/admin/ui-translations", uiPayload, access);
        assertThat(uiCreated.statusCode()).isEqualTo(200);
        int uiId = mapper.readTree(uiCreated.body()).get("id").asInt();
        assertThat(delete("/api/admin/ui-translations/" + uiId, access).statusCode()).isEqualTo(204);

        JsonNode auditEntries = mapper.readTree(get("/api/admin/audit?size=50", access).body());
        boolean hasUiAudit = false;
        for (JsonNode entry : auditEntries.get("items")) {
            if ("ui.updated".equals(entry.get("action").asText())) {
                hasUiAudit = true;
            }
        }
        assertThat(hasUiAudit).isTrue();

        JsonNode refreshed = mapper.readTree(post("/api/admin/auth/refresh",
                mapper.writeValueAsString(Map.of("refreshToken", refresh)), null).body());
        String newRefresh = refreshed.get("refreshToken").asText();
        assertThat(newRefresh).isNotEqualTo(refresh);

        assertThat(post("/api/admin/auth/refresh",
                mapper.writeValueAsString(Map.of("refreshToken", refresh)), null).statusCode()).isEqualTo(401);

        assertThat(post("/api/admin/auth/logout",
                mapper.writeValueAsString(Map.of("refreshToken", newRefresh)), null).statusCode()).isEqualTo(204);

        assertThat(post("/api/admin/auth/refresh",
                mapper.writeValueAsString(Map.of("refreshToken", newRefresh)), null).statusCode()).isEqualTo(401);

        assertThat(auditLog.count()).isGreaterThan(0);
    }

    @Test
    void wrongPasswordIsRejected() throws Exception {
        HttpResponse<String> response = post("/api/admin/auth/login",
                mapper.writeValueAsString(Map.of("email", EMAIL, "password", "wrong-password")), null);
        assertThat(response.statusCode()).isEqualTo(401);
    }

    @Test
    void pageEditorRoundTripsHomepageTextToPublicPage() throws Exception {
        JsonNode login = mapper.readTree(post("/api/admin/auth/login",
                mapper.writeValueAsString(Map.of("email", EMAIL, "password", PASSWORD)), null).body());
        String access = login.get("accessToken").asText();

        JsonNode current = mapper.readTree(get("/api/admin/pages/1", access).body());
        ObjectNode ka = (ObjectNode) current.get("translations").get("ka");
        String originalTitle = ka.get("title").asText();
        String smokeTitle = originalTitle + " [CMS smoke]";
        ka.put("title", smokeTitle);

        ObjectNode payload = mapper.createObjectNode();
        payload.put("status", current.get("status").asText());
        payload.put("sortOrder", current.get("sortOrder").asInt());
        if (current.get("ogImageId") == null || current.get("ogImageId").isNull()) {
            payload.putNull("ogImageId");
        } else {
            payload.put("ogImageId", current.get("ogImageId").asInt());
        }
        payload.set("translations", current.get("translations"));
        payload.set("sections", current.get("sections"));

        try {
            assertThat(put("/api/admin/pages/1", payload.toString(), access).statusCode()).isEqualTo(200);

            JsonNode publicPage = mapper.readTree(get("/api/public/pages/home?locale=ka", null).body());
            assertThat(publicPage.get("title").asText()).isEqualTo(smokeTitle);
        } finally {
            ka.put("title", originalTitle);
            assertThat(put("/api/admin/pages/1", payload.toString(), access).statusCode()).isEqualTo(200);
        }
    }

    private HttpResponse<String> get(String path, String bearer) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base() + path)).GET();
        if (bearer != null) {
            builder.header("Authorization", "Bearer " + bearer);
        }
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> post(String path, String json, String bearer) throws Exception {
        return send(path, "POST", json, bearer);
    }

    private HttpResponse<String> put(String path, String json, String bearer) throws Exception {
        return send(path, "PUT", json, bearer);
    }

    private HttpResponse<String> delete(String path, String bearer) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base() + path)).DELETE();
        if (bearer != null) {
            builder.header("Authorization", "Bearer " + bearer);
        }
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> send(String path, String method, String json, String bearer) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base() + path))
                .header("Content-Type", "application/json")
                .method(method, HttpRequest.BodyPublishers.ofString(json));
        if (bearer != null) {
            builder.header("Authorization", "Bearer " + bearer);
        }
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private String base() {
        return "http://localhost:" + port;
    }
}
