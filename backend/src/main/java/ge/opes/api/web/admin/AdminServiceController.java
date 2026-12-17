package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminServiceOfferingService;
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
@RequestMapping("/api/admin/services")
public class AdminServiceController {

    private final AdminServiceOfferingService services;

    public AdminServiceController(AdminServiceOfferingService services) {
        this.services = services;
    }

    @GetMapping
    public List<AdminDtos.ServiceView> list() {
        return services.list();
    }

    @GetMapping("/{id}")
    public AdminDtos.ServiceView get(@PathVariable Integer id) {
        return services.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.ServiceView create(@RequestBody AdminDtos.ServiceUpsert request) {
        return services.create(request);
    }

    @PutMapping("/{id}")
    public AdminDtos.ServiceView update(@PathVariable Integer id, @RequestBody AdminDtos.ServiceUpsert request) {
        return services.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        services.delete(id);
        return ResponseEntity.noContent().build();
    }
}
