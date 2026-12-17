package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminReferenceService;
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
@RequestMapping("/api/admin")
public class AdminReferenceController {

    private final AdminReferenceService reference;

    public AdminReferenceController(AdminReferenceService reference) {
        this.reference = reference;
    }

    @GetMapping("/categories")
    public List<AdminDtos.CategoryView> categories() {
        return reference.categories();
    }

    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.CategoryView createCategory(@RequestBody AdminDtos.CategoryUpsert request) {
        return reference.createCategory(request);
    }

    @PutMapping("/categories/{id}")
    public AdminDtos.CategoryView updateCategory(@PathVariable Integer id,
                                                 @RequestBody AdminDtos.CategoryUpsert request) {
        return reference.updateCategory(id, request);
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Integer id) {
        reference.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/news-types")
    public List<AdminDtos.NewsTypeView> newsTypes() {
        return reference.newsTypes();
    }

    @PostMapping("/news-types")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.NewsTypeView createNewsType(@RequestBody AdminDtos.NewsTypeUpsert request) {
        return reference.createNewsType(request);
    }

    @PutMapping("/news-types/{id}")
    public AdminDtos.NewsTypeView updateNewsType(@PathVariable Integer id,
                                                 @RequestBody AdminDtos.NewsTypeUpsert request) {
        return reference.updateNewsType(id, request);
    }

    @DeleteMapping("/news-types/{id}")
    public ResponseEntity<Void> deleteNewsType(@PathVariable Integer id) {
        reference.deleteNewsType(id);
        return ResponseEntity.noContent().build();
    }
}
