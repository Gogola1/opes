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
public class PageTranslation {

    @Column(name = "slug", length = 160)
    private String slug;

    @Column(name = "title", length = 200)
    private String title;

    @Column(name = "lead", length = 500)
    private String lead;

    @Column(name = "body_html", columnDefinition = "nvarchar(max)")
    private String bodyHtml;

    @Column(name = "meta_title", length = 200)
    private String metaTitle;

    @Column(name = "meta_description", length = 320)
    private String metaDescription;
}
