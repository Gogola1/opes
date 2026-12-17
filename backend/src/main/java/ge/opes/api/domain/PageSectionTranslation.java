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
public class PageSectionTranslation {

    @Column(name = "eyebrow", length = 120)
    private String eyebrow;

    @Column(name = "title", length = 250)
    private String title;

    @Column(name = "lead", length = 500)
    private String lead;

    @Column(name = "body_html", columnDefinition = "nvarchar(max)")
    private String bodyHtml;

    @Column(name = "quote", length = 1000)
    private String quote;

    @Column(name = "quote_source", length = 150)
    private String quoteSource;

    @Column(name = "image_alt", length = 255)
    private String imageAlt;

    @Column(name = "link_label", length = 120)
    private String linkLabel;

    @Column(name = "meta_text", length = 200)
    private String metaText;

    @Column(name = "caption", length = 300)
    private String caption;

    @Column(name = "note", length = 300)
    private String note;
}
