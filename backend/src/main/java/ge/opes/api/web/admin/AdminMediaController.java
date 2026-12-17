package ge.opes.api.web.admin;

import ge.opes.api.admin.MediaService;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/media")
public class AdminMediaController {

    private final MediaService media;

    public AdminMediaController(MediaService media) {
        this.media = media;
    }

    @GetMapping
    public PageResponse<AdminDtos.MediaView> list(@RequestParam(defaultValue = "0") int page,
                                                  @RequestParam(defaultValue = "24") int size) {
        return media.list(PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100)));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.MediaView upload(@RequestPart("file") MultipartFile file) {
        return media.upload(file);
    }

    @PutMapping("/{id}")
    public AdminDtos.MediaView update(@PathVariable Integer id,
                                      @RequestBody AdminDtos.MediaUpsert request) {
        return media.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        media.delete(id);
        return ResponseEntity.noContent().build();
    }
}
