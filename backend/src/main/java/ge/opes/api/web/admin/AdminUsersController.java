package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminUserService;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
@RequestMapping("/api/admin/users")
public class AdminUsersController {

    private final AdminUserService users;

    public AdminUsersController(AdminUserService users) {
        this.users = users;
    }

    @GetMapping
    public List<AdminDtos.UserView> list() {
        return users.list();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.UserView create(@RequestBody AdminDtos.UserCreate request) {
        return users.create(request);
    }

    @PutMapping("/{id}")
    public AdminDtos.UserView update(@PathVariable Integer id, @RequestBody AdminDtos.UserUpdate request) {
        return users.update(id, request);
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<Void> setPassword(@PathVariable Integer id,
                                            @RequestBody AdminDtos.UserPassword request) {
        users.setPassword(id, request);
        return ResponseEntity.noContent().build();
    }
}
