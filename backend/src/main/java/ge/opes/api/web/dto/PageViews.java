package ge.opes.api.web.dto;

import java.util.List;

public final class PageViews {

    private PageViews() {
    }

    public record PageView(
            Integer id,
            String code,
            String slug,
            String title,
            String lead,
            String bodyHtml,
            String metaTitle,
            String metaDescription,
            String ogImageUrl,
            List<SectionView> sections) {
    }

    public record SectionView(
            Integer id,
            String key,
            String type,
            int sortOrder,
            String eyebrow,
            String title,
            String lead,
            String bodyHtml,
            String quote,
            String quoteSource,
            String imageUrl,
            String imageAlt,
            String linkPath,
            String linkLabel,
            String metaText,
            String caption,
            String note,
            List<ItemView> items) {
    }

    public record ItemView(
            Integer id,
            String number,
            String title,
            String text,
            String linkPath,
            String linkLabel,
            List<String> tags) {
    }
}
