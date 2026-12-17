package ge.opes.api;

import ge.opes.api.repository.ContactMessageRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("local")
class PublicApiSmokeTest {

    @Value("${local.server.port}")
    private int port;

    @Autowired
    private ContactMessageRepository contactMessages;

    private final ObjectMapper mapper = new ObjectMapper();
    private final HttpClient client = HttpClient.newHttpClient();

    @Test
    void localesListThreeActiveLanguages() throws Exception {
        HttpResponse<String> response = get("/api/public/locales", null);
        assertThat(response.statusCode()).isEqualTo(200);
        JsonNode body = mapper.readTree(response.body());
        assertThat(body.isArray()).isTrue();
        assertThat(body.size()).isEqualTo(3);
        assertThat(body.get(0).get("code").asText()).isEqualTo("en");
        assertThat(body.get(0).get("isDefault").asBoolean()).isTrue();
    }

    @Test
    void homePageIsPublishedInEveryLanguage() throws Exception {
        for (String locale : new String[]{"en", "ka", "ru"}) {
            HttpResponse<String> response = get("/api/public/pages/home?locale=" + locale, null);
            assertThat(response.statusCode()).as("locale " + locale).isEqualTo(200);
            JsonNode body = mapper.readTree(response.body());
            assertThat(body.get("code").asText()).isEqualTo("home");
            assertThat(body.get("title").asText()).isNotBlank();
            assertThat(body.get("sections").size()).isGreaterThan(3);
        }
    }

    @Test
    void servicesBlogNewsAndTeamAreServed() throws Exception {
        JsonNode services = body(get("/api/public/services?locale=ru", null));
        assertThat(services.size()).isEqualTo(4);

        JsonNode blog = body(get("/api/public/blog?locale=en&size=10", null));
        assertThat(blog.get("items").size()).isEqualTo(3);

        JsonNode news = body(get("/api/public/news?locale=en&size=20", null));
        assertThat(news.get("items").size()).isGreaterThanOrEqualTo(6);

        JsonNode team = body(get("/api/public/team?locale=ka", null));
        assertThat(team.size()).isEqualTo(3);
    }

    @Test
    void settingsNavigationAndUiStringsResolve() throws Exception {
        JsonNode settings = body(get("/api/public/settings?locale=en", null));
        assertThat(settings.get("values").get("site.name").asText()).isEqualTo("OPES");
        assertThat(settings.get("socialLinks").size()).isGreaterThanOrEqualTo(1);

        JsonNode navigation = body(get("/api/public/navigation?locale=ka", null));
        assertThat(navigation.size()).isGreaterThanOrEqualTo(7);

        JsonNode ui = body(get("/api/public/ui?locale=en", null));
        assertThat(ui.get("scopes").get("common").size()).isGreaterThan(10);
    }

    @Test
    void unknownPageAndLocaleReturnClientErrors() throws Exception {
        assertThat(get("/api/public/pages/does-not-exist", null).statusCode()).isEqualTo(404);
        assertThat(get("/api/public/pages/home?locale=xx", null).statusCode()).isEqualTo(400);
    }

    @Test
    void contactFormStoresMessage() throws Exception {
        String payload = mapper.writeValueAsString(Map.of(
                "name", "Smoke Test",
                "email", "smoke@example.com",
                "company", "OPES QA",
                "message", "Automated smoke test message.",
                "locale", "en"));
        HttpResponse<String> response = post("/api/public/contact-messages", payload, null);
        assertThat(response.statusCode()).isEqualTo(201);
        JsonNode body = mapper.readTree(response.body());
        long id = body.get("id").asLong();
        assertThat(contactMessages.findById(id)).isPresent();
        contactMessages.deleteById(id);
    }

    @Test
    void invalidFormPayloadIsRejected() throws Exception {
        String payload = mapper.writeValueAsString(Map.of("name", "", "email", "not-an-email"));
        assertThat(post("/api/public/contact-messages", payload, null).statusCode()).isEqualTo(400);
    }

    private JsonNode body(HttpResponse<String> response) {
        assertThat(response.statusCode()).isEqualTo(200);
        return mapper.readTree(response.body());
    }

    private HttpResponse<String> get(String path, String bearer) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base() + path)).GET();
        if (bearer != null) {
            builder.header("Authorization", "Bearer " + bearer);
        }
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private HttpResponse<String> post(String path, String json, String bearer) throws Exception {
        HttpRequest.Builder builder = HttpRequest.newBuilder(URI.create(base() + path))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json));
        if (bearer != null) {
            builder.header("Authorization", "Bearer " + bearer);
        }
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
    }

    private String base() {
        return "http://localhost:" + port;
    }
}
