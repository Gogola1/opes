package ge.opes.api.web.dto;

import java.time.LocalDate;

public final class NewsViews {

    private NewsViews() {
    }

    public record TypeView(String code, String name) {
    }

    public record NewsSummaryView(
            Integer id,
            String slug,
            String title,
            String excerpt,
            String typeCode,
            String typeName,
            String imageUrl,
            LocalDate publishedOn,
            String videoUrl,
            String videoDuration,
            boolean featured) {
    }

    public record NewsDetailView(
            Integer id,
            String slug,
            String title,
            String excerpt,
            String bodyHtml,
            String typeCode,
            String typeName,
            String imageUrl,
            String imageAlt,
            LocalDate publishedOn,
            String videoUrl,
            String videoDuration,
            boolean featured,
            String metaTitle,
            String metaDescription) {
    }
}
