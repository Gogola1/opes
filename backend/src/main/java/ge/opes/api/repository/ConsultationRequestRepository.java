package ge.opes.api.repository;

import ge.opes.api.domain.ConsultationRequest;
import ge.opes.api.domain.ConsultationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsultationRequestRepository extends JpaRepository<ConsultationRequest, Long> {

    Page<ConsultationRequest> findAllByOrderByCreatedAtDesc(Pageable pageable);

    Page<ConsultationRequest> findByStatusOrderByCreatedAtDesc(ConsultationStatus status, Pageable pageable);

    long countByStatus(ConsultationStatus status);
}
