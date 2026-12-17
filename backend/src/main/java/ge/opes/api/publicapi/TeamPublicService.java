package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.TeamMember;
import ge.opes.api.domain.TeamMemberTranslation;
import ge.opes.api.repository.TeamMemberRepository;
import ge.opes.api.web.dto.TeamViews;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TeamPublicService {

    private final TeamMemberRepository members;
    private final LocaleService locales;

    public TeamPublicService(TeamMemberRepository members, LocaleService locales) {
        this.members = members;
        this.locales = locales;
    }

    @Transactional(readOnly = true)
    public List<TeamViews.TeamMemberView> list(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        return members.findByStatusOrderBySortOrderAsc(ContentStatus.PUBLISHED).stream()
                .map(member -> toView(member, locale, fallback))
                .toList();
    }

    private TeamViews.TeamMemberView toView(TeamMember member, String locale, String fallback) {
        TeamMemberTranslation translation = Translations.pick(member.getTranslations(), locale, fallback);
        List<String> expertise = member.getExpertise().stream()
                .map(expertiseItem -> Translations.pick(expertiseItem.getTranslations(), locale, fallback))
                .filter(java.util.Objects::nonNull)
                .map(translationItem -> translationItem.getText())
                .toList();
        return new TeamViews.TeamMemberView(
                member.getId(),
                translation == null ? null : translation.getInitials(),
                translation == null ? null : translation.getName(),
                translation == null ? null : translation.getRole(),
                translation == null ? null : translation.getBio(),
                MediaUrls.of(member.getPhoto()),
                member.getLinkedinUrl(),
                expertise);
    }

    static String memberName(TeamMember member, String locale, String fallback) {
        TeamMemberTranslation translation = Translations.pick(member.getTranslations(), locale, fallback);
        return translation == null ? null : translation.getName();
    }
}
