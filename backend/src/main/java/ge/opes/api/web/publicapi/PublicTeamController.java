package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.TeamPublicService;
import ge.opes.api.web.dto.TeamViews;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/public/team")
public class PublicTeamController {

    private final TeamPublicService team;

    public PublicTeamController(TeamPublicService team) {
        this.team = team;
    }

    @GetMapping
    public List<TeamViews.TeamMemberView> list(@RequestParam(required = false) String locale) {
        return team.list(locale);
    }
}
