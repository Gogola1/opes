package ge.opes.api.repository;

import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.TeamMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TeamMemberRepository extends JpaRepository<TeamMember, Integer> {

    List<TeamMember> findAllByOrderBySortOrderAsc();

    List<TeamMember> findByStatusOrderBySortOrderAsc(ContentStatus status);
}
