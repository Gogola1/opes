package ge.opes.api.web.dto;

import java.util.List;
import java.util.Map;

public final class SiteViews {

    private SiteViews() {
    }

    public record LocaleView(String code, String nativeName, boolean isDefault) {
    }

    public record SocialLinkView(String platform, String url) {
    }

    public record SettingsView(Map<String, String> values, List<SocialLinkView> socialLinks) {
    }

    public record NavigationItemView(String code, String slug, String title) {
    }

    public record UiStringsView(String locale, Map<String, Map<String, String>> scopes) {
    }

    public record RedirectView(String fromPath, String toPath, int statusCode) {
    }
}
