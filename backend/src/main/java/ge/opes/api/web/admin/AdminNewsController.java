package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminNewsService;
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
@RequestMapping("/api/admin/news")
public class AdminNewsController {

    private final AdminNewsService news;

    public AdminNewsController(AdminNewsService news) {
        this.news = news;
    }

    @GetMapping
    public List<AdminDtos.NewsView> list() {
        return news.list();
    }

    @GetMapping("/{id}")
    public AdminDtos.NewsView get(@PathVariable Integer id) {
        return news.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.NewsView create(@RequestBody AdminDtos.NewsUpsert request) {
        return news.create(request);
    }

    @PutMapping("/{id}")
    public AdminDtos.NewsView update(@PathVariable Integer id, @RequestBody AdminDtos.NewsUpsert request) {
        return news.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        news.delete(id);
        return ResponseEntity.noContent().build();
    }
}
