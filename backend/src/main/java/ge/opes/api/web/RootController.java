package ge.opes.api.web;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class RootController {

    @GetMapping(value = "/", produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> index() {
        return Map.of(
                "service", "OPES API",
                "status", "UP",
                "message", "OPES API მუშაობს. საჯარო მონაცემები იხილეთ ბმულებზე.",
                "endpoints", List.of(
                        "/api/public/locales",
                        "/api/public/settings",
                        "/api/public/pages/home?locale=ka",
                        "/api/public/services",
                        "/api/public/team",
                        "/api/public/blog",
                        "/api/public/news",
                        "/actuator/health"));
    }
}
