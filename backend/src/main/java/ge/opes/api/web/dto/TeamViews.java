package ge.opes.api.web.dto;

import java.util.List;

public final class TeamViews {

    private TeamViews() {
    }

    public record TeamMemberView(
            Integer id,
            String initials,
            String name,
            String role,
            String bio,
            String photoUrl,
            String linkedinUrl,
            List<String> expertise) {
    }
}
