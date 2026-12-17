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

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "news_items")
@Getter
@Setter
public class NewsItem extends TimestampedEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "news_type_id", nullable = false)
    private NewsType newsType;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "image_id")
    private Media image;

    @Column(name = "published_on", nullable = false)
    private LocalDate publishedOn;

    @Column(name = "video_url", length = 500)
    private String videoUrl;

    @Column(name = "video_duration", length = 20)
    private String videoDuration;

    @Column(name = "status", nullable = false, length = 20)
    private ContentStatus status;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "news_item_translations", joinColumns = @JoinColumn(name = "news_id"))
    @MapKeyColumn(name = "locale_code", columnDefinition = "char(2)")
    private Map<String, NewsItemTranslation> translations = new HashMap<>();
}
