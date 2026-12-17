package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminTeamService;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/team")
public class AdminTeamController {

    private final AdminTeamService team;

    public AdminTeamController(AdminTeamService team) {
        this.team = team;
    }

    @GetMapping
    public List<AdminDtos.TeamView> list() {
        return team.list();
    }

    @GetMapping("/{id}")
    public AdminDtos.TeamView get(@PathVariable Integer id) {
        return team.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.TeamView create(@RequestBody AdminDtos.TeamUpsert request) {
        return team.create(request);
    }

    @PutMapping("/{id}")
    public AdminDtos.TeamView update(@PathVariable Integer id, @RequestBody AdminDtos.TeamUpsert request) {
        return team.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        team.delete(id);
        return ResponseEntity.noContent().build();
    }
}
