package ge.opes.api.repository;

import ge.opes.api.domain.SocialLink;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SocialLinkRepository extends JpaRepository<SocialLink, Integer> {

    List<SocialLink> findAllByOrderBySortOrderAsc();

    List<SocialLink> findByActiveTrueOrderBySortOrderAsc();
}
