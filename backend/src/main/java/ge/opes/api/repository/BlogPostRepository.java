package ge.opes.api.repository;

import ge.opes.api.domain.BlogPost;
import ge.opes.api.domain.ContentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BlogPostRepository extends JpaRepository<BlogPost, Integer> {

    Page<BlogPost> findByStatusOrderByPublishedAtDesc(ContentStatus status, Pageable pageable);

    Page<BlogPost> findByStatusAndCategoryIdOrderByPublishedAtDesc(ContentStatus status, Integer categoryId, Pageable pageable);

    List<BlogPost> findByStatusOrderByPublishedAtDesc(ContentStatus status);

    List<BlogPost> findAllByOrderByCreatedAtDesc();

    @Query("select distinct p from BlogPost p join p.translations t where p.status = :status and key(t) = :locale and t.slug = :slug")
    Optional<BlogPost> findByTranslationSlug(@Param("status") ContentStatus status,
                                             @Param("locale") String locale,
                                             @Param("slug") String slug);

    long countByStatus(ContentStatus status);
}
