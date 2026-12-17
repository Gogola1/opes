package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminAuditService;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminAuditController {

    private final AdminAuditService audit;

    public AdminAuditController(AdminAuditService audit) {
        this.audit = audit;
    }

    @GetMapping("/audit")
    public PageResponse<AdminDtos.AuditView> entries(@RequestParam(defaultValue = "0") int page,
                                                     @RequestParam(defaultValue = "50") int size) {
        return audit.entries(PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100)));
    }

    @GetMapping("/stats")
    public AdminDtos.StatsView stats() {
        return audit.stats();
    }
}
