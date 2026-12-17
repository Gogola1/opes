package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminInboxService;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/inbox")
public class AdminInboxController {

    private final AdminInboxService inbox;

    public AdminInboxController(AdminInboxService inbox) {
        this.inbox = inbox;
    }

    @GetMapping("/consultations")
    public PageResponse<AdminDtos.ConsultationView> consultations(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return inbox.consultations(status, PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    @GetMapping("/consultations/{id}")
    public AdminDtos.ConsultationView consultation(@PathVariable Long id) {
        return inbox.consultation(id);
    }

    @PatchMapping("/consultations/{id}")
    public AdminDtos.ConsultationView updateConsultation(@PathVariable Long id,
                                                         @RequestBody AdminDtos.InboxUpdate request) {
        return inbox.updateConsultation(id, request);
    }

    @GetMapping("/messages")
    public PageResponse<AdminDtos.ContactView> messages(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return inbox.messages(status, PageRequest.of(Math.max(page, 0), clamp(size)));
    }

    @GetMapping("/messages/{id}")
    public AdminDtos.ContactView message(@PathVariable Long id) {
        return inbox.message(id);
    }

    @PatchMapping("/messages/{id}")
    public AdminDtos.ContactView updateMessage(@PathVariable Long id,
                                               @RequestBody AdminDtos.InboxUpdate request) {
        return inbox.updateMessage(id, request);
    }

    private static int clamp(int size) {
        return Math.min(Math.max(size, 1), 100);
    }
}
