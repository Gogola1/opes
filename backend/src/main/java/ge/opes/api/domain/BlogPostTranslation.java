package ge.opes.api.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class BlogPostTranslation {

    @Column(name = "slug", nullable = false, length = 160)
    private String slug;

    @Column(name = "title", nullable = false, length = 250)
    private String title;

    @Column(name = "excerpt", length = 600)
    private String excerpt;

    @Column(name = "body_html", columnDefinition = "nvarchar(max)")
    private String bodyHtml;

    @Column(name = "pull_quote", length = 500)
    private String pullQuote;

    @Column(name = "image_alt", length = 255)
    private String imageAlt;

    @Column(name = "meta_title", length = 200)
    private String metaTitle;

    @Column(name = "meta_description", length = 320)
    private String metaDescription;
}
