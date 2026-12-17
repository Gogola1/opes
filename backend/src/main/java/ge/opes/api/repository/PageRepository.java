package ge.opes.api.repository;

import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PageRepository extends JpaRepository<Page, Integer> {

    Optional<Page> findByCode(String code);

    List<Page> findAllByOrderBySortOrderAsc();

    List<Page> findByStatusOrderBySortOrderAsc(ContentStatus status);

    Optional<Page> findByCodeAndStatus(String code, ContentStatus status);

    @Query("select distinct p from Page p join p.translations t where p.status = :status and key(t) = :locale and t.slug = :slug")
    Optional<Page> findByTranslationSlug(@Param("status") ContentStatus status,
                                         @Param("locale") String locale,
                                         @Param("slug") String slug);
}
