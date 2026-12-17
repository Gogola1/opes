package ge.opes.api.domain;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapKeyColumn;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "page_section_items")
@Getter
@Setter
public class PageSectionItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "section_id", nullable = false)
    private PageSection section;

    @Column(name = "number", length = 10)
    private String number;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    @Column(name = "is_visible", nullable = false)
    private boolean visible;

    @Column(name = "link_path", length = 300)
    private String linkPath;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "page_section_item_translations", joinColumns = @JoinColumn(name = "item_id"))
    @MapKeyColumn(name = "locale_code", columnDefinition = "char(2)")
    private Map<String, PageSectionItemTranslation> translations = new HashMap<>();
}
