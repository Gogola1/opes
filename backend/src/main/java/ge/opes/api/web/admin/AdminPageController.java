package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminPageService;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/pages")
public class AdminPageController {

    private final AdminPageService pages;

    public AdminPageController(AdminPageService pages) {
        this.pages = pages;
    }

    @GetMapping
    public List<AdminDtos.PageView> list() {
        return pages.list();
    }

    @GetMapping("/{id}")
    public AdminDtos.PageView get(@PathVariable Integer id) {
        return pages.get(id);
    }

    @PutMapping("/{id}")
    public AdminDtos.PageView update(@PathVariable Integer id, @RequestBody AdminDtos.PageUpsert request) {
        return pages.update(id, request);
    }
}
