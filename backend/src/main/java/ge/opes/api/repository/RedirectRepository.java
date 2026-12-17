package ge.opes.api.repository;

import ge.opes.api.domain.Redirect;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RedirectRepository extends JpaRepository<Redirect, Integer> {

    List<Redirect> findAllByOrderByFromPathAsc();

    List<Redirect> findByActiveTrue();

    Optional<Redirect> findByFromPath(String fromPath);
}
