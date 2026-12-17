package ge.opes.api.web.dto;

import java.util.List;

public final class ServiceViews {

    private ServiceViews() {
    }

    public record ServiceSummaryView(
            Integer id,
            String code,
            String number,
            String slug,
            String title,
            String eyebrow,
            String summary,
            String imageUrl) {
    }

    public record ServiceDetailView(
            Integer id,
            String code,
            String number,
            String slug,
            String title,
            String eyebrow,
            String summary,
            String lead,
            String imageUrl,
            String imageAlt,
            String metaTitle,
            String metaDescription,
            List<GroupView> groups) {
    }

    public record GroupView(String kind, List<ItemView> items) {
    }

    public record ItemView(String number, String title, String text) {
    }
}
