package ge.opes.api.repository;

import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.NewsItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface NewsItemRepository extends JpaRepository<NewsItem, Integer> {

    Page<NewsItem> findByStatusOrderByPublishedOnDesc(ContentStatus status, Pageable pageable);

    Page<NewsItem> findByStatusAndNewsTypeIdOrderByPublishedOnDesc(ContentStatus status, Integer newsTypeId, Pageable pageable);

    List<NewsItem> findByStatusOrderByPublishedOnDesc(ContentStatus status);

    List<NewsItem> findAllByOrderByPublishedOnDesc();

    @Query("select distinct n from NewsItem n join n.translations t where n.status = :status and key(t) = :locale and t.slug = :slug")
    Optional<NewsItem> findByTranslationSlug(@Param("status") ContentStatus status,
                                             @Param("locale") String locale,
                                             @Param("slug") String slug);

    long countByStatus(ContentStatus status);
}
