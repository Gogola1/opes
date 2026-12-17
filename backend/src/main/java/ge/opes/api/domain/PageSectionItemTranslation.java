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
public class PageSectionItemTranslation {

    @Column(name = "title", length = 250)
    private String title;

    @Column(name = "text", length = 1000)
    private String text;

    @Column(name = "link_label", length = 120)
    private String linkLabel;

    @Column(name = "tags", length = 300)
    private String tags;
}
