package ge.opes.api.web.dto;

import java.time.LocalDateTime;

public final class BlogViews {

    private BlogViews() {
    }

    public record CategoryView(String code, String slug, String name) {
    }

    public record AuthorView(String name, String role, String photoUrl) {
    }

    public record PostSummaryView(
            Integer id,
            String slug,
            String title,
            String excerpt,
            String imageUrl,
            String categorySlug,
            String categoryName,
            LocalDateTime publishedAt,
            boolean featured,
            String authorName) {
    }

    public record PostDetailView(
            Integer id,
            String slug,
            String title,
            String excerpt,
            String bodyHtml,
            String pullQuote,
            String imageUrl,
            String imageAlt,
            String metaTitle,
            String metaDescription,
            LocalDateTime publishedAt,
            boolean featured,
            CategoryView category,
            AuthorView author) {
    }
}
