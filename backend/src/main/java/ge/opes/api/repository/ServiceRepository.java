package ge.opes.api.repository;

import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.ServiceOffering;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ServiceRepository extends JpaRepository<ServiceOffering, Integer> {

    Optional<ServiceOffering> findByCode(String code);

    List<ServiceOffering> findAllByOrderBySortOrderAsc();

    List<ServiceOffering> findByStatusOrderBySortOrderAsc(ContentStatus status);

    @Query("select distinct s from ServiceOffering s join s.translations t where s.status = :status and key(t) = :locale and t.slug = :slug")
    Optional<ServiceOffering> findByTranslationSlug(@Param("status") ContentStatus status,
                                                    @Param("locale") String locale,
                                                    @Param("slug") String slug);
}
