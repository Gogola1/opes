package ge.opes.api.repository;

import ge.opes.api.domain.SiteSetting;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SiteSettingRepository extends JpaRepository<SiteSetting, Integer> {

    List<SiteSetting> findAllByOrderBySettingKeyAsc();

    Optional<SiteSetting> findBySettingKeyAndLocaleCode(String settingKey, String localeCode);

    List<SiteSetting> findBySettingKey(String settingKey);
}
