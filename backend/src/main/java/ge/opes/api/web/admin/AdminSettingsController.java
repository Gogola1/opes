package ge.opes.api.web.admin;

import ge.opes.api.admin.AdminSettingsService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminSettingsController {

    private final AdminSettingsService settings;

    public AdminSettingsController(AdminSettingsService settings) {
        this.settings = settings;
    }

    @GetMapping("/site-settings")
    public List<AdminDtos.SettingView> siteSettings() {
        return settings.settings();
    }

    @PutMapping("/site-settings")
    public List<AdminDtos.SettingView> updateSiteSettings(@RequestBody AdminDtos.SettingUpsert request) {
        return settings.updateSettings(request);
    }

    @GetMapping("/social-links")
    public List<AdminDtos.SocialView> socialLinks() {
        return settings.socialLinks();
    }

    @PostMapping("/social-links")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.SocialView createSocialLink(@RequestBody AdminDtos.SocialUpsert request) {
        return settings.createSocialLink(request);
    }

    @PutMapping("/social-links/{id}")
    public AdminDtos.SocialView updateSocialLink(@PathVariable Integer id,
                                                 @RequestBody AdminDtos.SocialUpsert request) {
        return settings.updateSocialLink(id, request);
    }

    @DeleteMapping("/social-links/{id}")
    public ResponseEntity<Void> deleteSocialLink(@PathVariable Integer id) {
        settings.deleteSocialLink(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/redirects")
    public List<AdminDtos.RedirectView> redirects() {
        return settings.redirects();
    }

    @PostMapping("/redirects")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminDtos.RedirectView createRedirect(@RequestBody AdminDtos.RedirectUpsert request) {
        return settings.createRedirect(request);
    }

    @PutMapping("/redirects/{id}")
    public AdminDtos.RedirectView updateRedirect(@PathVariable Integer id,
                                                 @RequestBody AdminDtos.RedirectUpsert request) {
        return settings.updateRedirect(id, request);
    }

    @DeleteMapping("/redirects/{id}")
    public ResponseEntity<Void> deleteRedirect(@PathVariable Integer id) {
        settings.deleteRedirect(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/ui-translations")
    public List<AdminDtos.UiView> uiTranslations(@RequestParam(required = false) String scope,
                                                 @RequestParam(required = false) String search) {
        return settings.uiTranslations(scope, search);
    }

    @PutMapping("/ui-translations")
    public AdminDtos.UiView upsertUiTranslation(@RequestBody AdminDtos.UiUpsert request) {
        return settings.upsertUiTranslation(request);
    }

    @DeleteMapping("/ui-translations/{id}")
    public ResponseEntity<Void> deleteUiTranslation(@PathVariable Integer id) {
        settings.deleteUiTranslation(id);
        return ResponseEntity.noContent().build();
    }
}
