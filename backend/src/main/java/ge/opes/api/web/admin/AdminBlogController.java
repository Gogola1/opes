package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminBlogService;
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
@RequestMapping("/api/admin/blog")
public class AdminBlogController {

    private final AdminBlogService blog;

    public AdminBlogController(AdminBlogService blog) {
        this.blog = blog;
    }

    @GetMapping
    public List<AdminDtos.BlogView> list() {
        return blog.list();
    }

    @GetMapping("/{id}")
    public AdminDtos.BlogView get(@PathVariable Integer id) {
        return blog.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.BlogView create(@RequestBody AdminDtos.BlogUpsert request) {
        return blog.create(request);
    }

    @PutMapping("/{id}")
    public AdminDtos.BlogView update(@PathVariable Integer id, @RequestBody AdminDtos.BlogUpsert request) {
        return blog.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        blog.delete(id);
        return ResponseEntity.noContent().build();
    }
}
