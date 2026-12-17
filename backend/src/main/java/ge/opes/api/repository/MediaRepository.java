package ge.opes.api.repository;

import ge.opes.api.domain.Media;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MediaRepository extends JpaRepository<Media, Integer> {

    Page<Media> findAllByOrderByCreatedAtDesc(Pageable pageable);

    Optional<Media> findByStoragePath(String storagePath);
}
