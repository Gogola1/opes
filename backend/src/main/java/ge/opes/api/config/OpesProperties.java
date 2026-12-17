package ge.opes.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;
import java.util.List;

@ConfigurationProperties(prefix = "opes")
public record OpesProperties(
        Cors cors,
        Security security,
        Media media
) {

    public record Cors(List<String> allowedOrigins) {
    }

    public record Security(Jwt jwt, Admin admin) {
    }

    public record Jwt(String issuer, String secret, Duration accessTokenTtl, Duration refreshTokenTtl) {
    }

    public record Admin(String bootstrapEmail, String bootstrapPassword, String bootstrapName) {
    }

    public record Media(String storageDir, String publicPath) {
    }
}
