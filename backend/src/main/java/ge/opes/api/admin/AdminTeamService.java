package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.TeamMember;
import ge.opes.api.domain.TeamMemberExpertise;
import ge.opes.api.domain.TeamMemberTranslation;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.TeamMemberRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminTeamService {

    private final TeamMemberRepository members;
    private final AdminSupport support;
    private final AuditService audit;

    public AdminTeamService(TeamMemberRepository members, AdminSupport support, AuditService audit) {
        this.members = members;
        this.support = support;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.TeamView> list() {
        return members.findAllByOrderBySortOrderAsc().stream().map(this::view).toList();
    }

    @Transactional(readOnly = true)
    public AdminDtos.TeamView get(Integer id) {
        return view(load(id));
    }

    @Transactional
    public AdminDtos.TeamView create(AdminDtos.TeamUpsert request) {
        TeamMember member = new TeamMember();
        apply(member, request);
        if (member.getStatus() == ContentStatus.PUBLISHED && member.getPublishedAt() == null) {
            member.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        TeamMember saved = members.save(member);
        audit.recordActor("team.created", "team_member", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public AdminDtos.TeamView update(Integer id, AdminDtos.TeamUpsert request) {
        TeamMember member = load(id);
        apply(member, request);
        if (member.getStatus() == ContentStatus.PUBLISHED && member.getPublishedAt() == null) {
            member.setPublishedAt(LocalDateTime.now(ZoneOffset.UTC));
        }
        TeamMember saved = members.save(member);
        audit.recordActor("team.updated", "team_member", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public void delete(Integer id) {
        TeamMember member = load(id);
        members.delete(member);
        audit.recordActor("team.deleted", "team_member", id.longValue(), null);
    }

    private void apply(TeamMember member, AdminDtos.TeamUpsert request) {
        member.setPhoto(support.image(request.photoId()));
        member.setLinkedinUrl(AdminSupport.blankToNull(request.linkedinUrl()));
        member.setStatus(AdminSupport.parseEnum(ContentStatus.class, request.status(), ContentStatus.DRAFT));
        if (request.sortOrder() != null) {
            member.setSortOrder(request.sortOrder());
        }
        if (request.publishedAt() != null) {
            member.setPublishedAt(request.publishedAt());
        }
        if (request.translations() != null && !request.translations().isEmpty()) {
            request.translations().forEach(this::validateTranslation);
            member.getTranslations().clear();
            member.getTranslations().putAll(request.translations());
        } else if (member.getId() == null) {
            throw new BadRequestException("At least one translation is required");
        }
        if (request.expertise() != null) {
            applyExpertise(member, request.expertise());
        }
    }

    private void validateTranslation(String locale, TeamMemberTranslation translation) {
        if (translation == null) {
            throw new BadRequestException("Translation for " + locale + " is empty");
        }
        AdminSupport.requireText(translation.getName(), "name[" + locale + "]");
    }

    private void applyExpertise(TeamMember member, List<AdminDtos.ExpertiseUpsert> specs) {
        Map<Integer, TeamMemberExpertise> existing = new LinkedHashMap<>();
        for (TeamMemberExpertise expertise : member.getExpertise()) {
            existing.put(expertise.getId(), expertise);
        }
        List<TeamMemberExpertise> next = new ArrayList<>();
        int index = 0;
        for (AdminDtos.ExpertiseUpsert spec : specs) {
            TeamMemberExpertise expertise;
            if (spec.id() == null) {
                expertise = new TeamMemberExpertise();
            } else {
                expertise = existing.remove(spec.id());
                if (expertise == null) {
                    throw new BadRequestException("Unknown expertise row: " + spec.id());
                }
            }
            expertise.setMember(member);
            expertise.setSortOrder(spec.sortOrder() == null ? index : spec.sortOrder());
            if (spec.translations() != null) {
                expertise.getTranslations().clear();
                expertise.getTranslations().putAll(spec.translations());
            }
            next.add(expertise);
            index++;
        }
        member.getExpertise().clear();
        member.getExpertise().addAll(next);
    }

    private TeamMember load(Integer id) {
        return members.findById(id).orElseThrow(() -> new NotFoundException("Team member not found: " + id));
    }

    private AdminDtos.TeamView view(TeamMember member) {
        return new AdminDtos.TeamView(
                member.getId(),
                member.getStatus().name().toLowerCase(Locale.ROOT),
                member.getSortOrder(),
                member.getPublishedAt(),
                member.getPhoto() == null ? null : member.getPhoto().getId(),
                member.getLinkedinUrl(),
                member.getUpdatedAt(),
                new LinkedHashMap<>(member.getTranslations()),
                member.getExpertise().stream()
                        .map(expertise -> new AdminDtos.ExpertiseView(
                                expertise.getId(),
                                expertise.getSortOrder(),
                                new LinkedHashMap<>(expertise.getTranslations())))
                        .toList());
    }
}
