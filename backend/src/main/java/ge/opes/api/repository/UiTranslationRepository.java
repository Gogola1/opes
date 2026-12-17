package ge.opes.api.repository;

import ge.opes.api.domain.UiTranslation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UiTranslationRepository extends JpaRepository<UiTranslation, Integer> {

    List<UiTranslation> findByLocaleCodeOrderByScopeAscTranslationKeyAsc(String localeCode);

    List<UiTranslation> findAllByOrderByScopeAscTranslationKeyAscLocaleCodeAsc();

    List<UiTranslation> findByScopeOrderByTranslationKeyAsc(String scope);

    Optional<UiTranslation> findByScopeAndTranslationKeyAndLocaleCode(String scope, String translationKey, String localeCode);
}
