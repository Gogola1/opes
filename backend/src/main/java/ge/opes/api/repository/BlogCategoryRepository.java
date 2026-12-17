package ge.opes.api.repository;

import ge.opes.api.domain.BlogCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BlogCategoryRepository extends JpaRepository<BlogCategory, Integer> {

    List<BlogCategory> findAllByOrderBySortOrderAsc();

    Optional<BlogCategory> findByCode(String code);

    @Query("select distinct c from BlogCategory c join c.translations t where key(t) = :locale and t.slug = :slug")
    Optional<BlogCategory> findByTranslationSlug(@Param("locale") String locale, @Param("slug") String slug);
}
