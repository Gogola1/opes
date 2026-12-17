package ge.opes.api.repository;

import ge.opes.api.domain.Locale;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LocaleRepository extends JpaRepository<Locale, String> {

    List<Locale> findByActiveTrueOrderBySortOrderAsc();

    Optional<Locale> findFirstByIsDefaultTrue();

    Optional<Locale> findByCodeAndActiveTrue(String code);
}
