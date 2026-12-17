package ge.opes.api.repository;

import ge.opes.api.domain.NewsType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NewsTypeRepository extends JpaRepository<NewsType, Integer> {

    List<NewsType> findAllByOrderBySortOrderAsc();

    Optional<NewsType> findByCode(String code);
}
