package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.domain.Redirect;
import ge.opes.api.domain.SiteSetting;
import ge.opes.api.domain.SocialLink;
import ge.opes.api.domain.UiTranslation;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.LocaleRepository;
import ge.opes.api.repository.RedirectRepository;
import ge.opes.api.repository.SiteSettingRepository;
import ge.opes.api.repository.SocialLinkRepository;
import ge.opes.api.repository.UiTranslationRepository;
import ge.opes.api.web.dto.AdminDtos;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class AdminSettingsService {

    private final SiteSettingRepository settings;
    private final SocialLinkRepository socialLinks;
    private final RedirectRepository redirects;
    private final UiTranslationRepository uiTranslations;
    private final LocaleRepository locales;
    private final AuditService audit;

    public AdminSettingsService(SiteSettingRepository settings,
                                SocialLinkRepository socialLinks,
                                RedirectRepository redirects,
                                UiTranslationRepository uiTranslations,
                                LocaleRepository locales,
                                AuditService audit) {
        this.settings = settings;
        this.socialLinks = socialLinks;
        this.redirects = redirects;
        this.uiTranslations = uiTranslations;
        this.locales = locales;
        this.audit = audit;
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.SettingView> settings() {
        return settings.findAllByOrderBySettingKeyAsc().stream()
                .map(setting -> new AdminDtos.SettingView(
                        setting.getId(),
                        setting.getSettingKey(),
                        setting.getLocaleCode() == null ? null : setting.getLocaleCode().trim(),
                        setting.getSettingValue(),
                        setting.getUpdatedAt()))
                .toList();
    }

    @Transactional
    public List<AdminDtos.SettingView> updateSettings(AdminDtos.SettingUpsert request) {
        if (request.values() == null || request.values().isEmpty()) {
            throw new BadRequestException("No settings supplied");
        }
        for (AdminDtos.SettingValue value : request.values()) {
            String key = AdminSupport.requireText(value.key(), "setting key");
            String locale = null;
            if (value.locale() != null && !value.locale().isBlank()) {
                String normalized = value.locale().trim().toLowerCase(Locale.ROOT);
                locales.findById(normalized).orElseThrow(() -> new BadRequestException("Unknown locale: " + normalized));
                locale = normalized;
            }
            if (value.value() == null) {
                throw new BadRequestException("Setting value is required for " + key);
            }
            String finalLocale = locale;
            SiteSetting setting = settings.findBySettingKeyAndLocaleCode(key, locale)
                    .orElseGet(() -> {
                        SiteSetting created = new SiteSetting();
                        created.setSettingKey(key);
                        created.setLocaleCode(finalLocale);
                        return created;
                    });
            setting.setSettingValue(value.value());
            settings.save(setting);
        }
        audit.recordActor("settings.updated", "site_setting", null, Map.of("count", request.values().size()));
        return settings();
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.SocialView> socialLinks() {
        return socialLinks.findAllByOrderBySortOrderAsc().stream()
                .map(link -> new AdminDtos.SocialView(
                        link.getId(), link.getPlatform(), link.getUrl(), link.getSortOrder(), link.isActive()))
                .toList();
    }

    @Transactional
    public AdminDtos.SocialView createSocialLink(AdminDtos.SocialUpsert request) {
        SocialLink link = new SocialLink();
        applySocial(link, request);
        SocialLink saved = socialLinks.save(link);
        audit.recordActor("social.created", "social_link", saved.getId().longValue(),
                Map.of("platform", saved.getPlatform()));
        return view(saved);
    }

    @Transactional
    public AdminDtos.SocialView updateSocialLink(Integer id, AdminDtos.SocialUpsert request) {
        SocialLink link = socialLinks.findById(id)
                .orElseThrow(() -> new NotFoundException("Social link not found: " + id));
        applySocial(link, request);
        SocialLink saved = socialLinks.save(link);
        audit.recordActor("social.updated", "social_link", saved.getId().longValue(),
                Map.of("platform", saved.getPlatform()));
        return view(saved);
    }

    @Transactional
    public void deleteSocialLink(Integer id) {
        SocialLink link = socialLinks.findById(id)
                .orElseThrow(() -> new NotFoundException("Social link not found: " + id));
        socialLinks.delete(link);
        audit.recordActor("social.deleted", "social_link", id.longValue(), null);
    }

    private void applySocial(SocialLink link, AdminDtos.SocialUpsert request) {
        link.setPlatform(AdminSupport.requireText(request.platform(), "platform"));
        link.setUrl(AdminSupport.requireText(request.url(), "url"));
        if (request.sortOrder() != null) {
            link.setSortOrder(request.sortOrder());
        }
        link.setActive(request.active() == null || request.active());
    }

    private AdminDtos.SocialView view(SocialLink link) {
        return new AdminDtos.SocialView(
                link.getId(), link.getPlatform(), link.getUrl(), link.getSortOrder(), link.isActive());
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.RedirectView> redirects() {
        return redirects.findAllByOrderByFromPathAsc().stream()
                .map(redirect -> new AdminDtos.RedirectView(
                        redirect.getId(),
                        redirect.getFromPath(),
                        redirect.getToPath(),
                        redirect.getStatusCode(),
                        redirect.isActive()))
                .toList();
    }

    @Transactional
    public AdminDtos.RedirectView createRedirect(AdminDtos.RedirectUpsert request) {
        Redirect redirect = new Redirect();
        applyRedirect(redirect, request);
        Redirect saved = redirects.save(redirect);
        audit.recordActor("redirect.created", "redirect", saved.getId().longValue(),
                Map.of("from", saved.getFromPath()));
        return view(saved);
    }

    @Transactional
    public AdminDtos.RedirectView updateRedirect(Integer id, AdminDtos.RedirectUpsert request) {
        Redirect redirect = redirects.findById(id)
                .orElseThrow(() -> new NotFoundException("Redirect not found: " + id));
        applyRedirect(redirect, request);
        Redirect saved = redirects.save(redirect);
        audit.recordActor("redirect.updated", "redirect", saved.getId().longValue(),
                Map.of("from", saved.getFromPath()));
        return view(saved);
    }

    @Transactional
    public void deleteRedirect(Integer id) {
        Redirect redirect = redirects.findById(id)
                .orElseThrow(() -> new NotFoundException("Redirect not found: " + id));
        redirects.delete(redirect);
        audit.recordActor("redirect.deleted", "redirect", id.longValue(), null);
    }

    private void applyRedirect(Redirect redirect, AdminDtos.RedirectUpsert request) {
        String from = AdminSupport.requireText(request.fromPath(), "fromPath");
        if (!from.startsWith("/")) {
            throw new BadRequestException("fromPath must start with '/'");
        }
        String to = AdminSupport.requireText(request.toPath(), "toPath");
        short statusCode = request.statusCode() == null ? 301 : request.statusCode().shortValue();
        if (statusCode != 301 && statusCode != 302 && statusCode != 308) {
            throw new BadRequestException("statusCode must be one of 301, 302, 308");
        }
        redirect.setFromPath(from);
        redirect.setToPath(to);
        redirect.setStatusCode(statusCode);
        redirect.setActive(request.active() == null || request.active());
    }

    private AdminDtos.RedirectView view(Redirect redirect) {
        return new AdminDtos.RedirectView(
                redirect.getId(),
                redirect.getFromPath(),
                redirect.getToPath(),
                redirect.getStatusCode(),
                redirect.isActive());
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.UiView> uiTranslations(String scope, String search) {
        List<UiTranslation> rows = scope == null || scope.isBlank()
                ? uiTranslations.findAllByOrderByScopeAscTranslationKeyAscLocaleCodeAsc()
                : uiTranslations.findByScopeOrderByTranslationKeyAsc(scope.trim());
        String needle = search == null ? null : search.trim().toLowerCase(Locale.ROOT);
        return rows.stream()
                .filter(row -> needle == null || needle.isEmpty()
                        || row.getTranslationKey().toLowerCase(Locale.ROOT).contains(needle)
                        || row.getValue().toLowerCase(Locale.ROOT).contains(needle))
                .map(row -> new AdminDtos.UiView(
                        row.getId(),
                        row.getScope(),
                        row.getTranslationKey(),
                        row.getLocaleCode().trim(),
                        row.getValue(),
                        row.getUpdatedAt()))
                .toList();
    }

    @Transactional
    public AdminDtos.UiView upsertUiTranslation(AdminDtos.UiUpsert request) {
        String scope = request.scope() == null || request.scope().isBlank() ? "common" : request.scope().trim();
        String key = AdminSupport.requireText(request.key(), "key");
        String locale = AdminSupport.requireText(request.locale(), "locale").toLowerCase(Locale.ROOT);
        String value = AdminSupport.requireText(request.value(), "value");
        locales.findById(locale).orElseThrow(() -> new BadRequestException("Unknown locale: " + locale));
        UiTranslation row = uiTranslations.findByScopeAndTranslationKeyAndLocaleCode(scope, key, locale)
                .orElseGet(() -> {
                    UiTranslation created = new UiTranslation();
                    created.setScope(scope);
                    created.setTranslationKey(key);
                    created.setLocaleCode(locale);
                    return created;
                });
        row.setValue(value);
        UiTranslation saved = uiTranslations.save(row);
        audit.recordActor("ui.updated", "ui_translation", saved.getId().longValue(),
                Map.of("scope", scope, "key", key, "locale", locale));
        return new AdminDtos.UiView(
                saved.getId(), saved.getScope(), saved.getTranslationKey(),
                saved.getLocaleCode().trim(), saved.getValue(), saved.getUpdatedAt());
    }

    @Transactional
    public void deleteUiTranslation(Integer id) {
        UiTranslation row = uiTranslations.findById(id)
                .orElseThrow(() -> new NotFoundException("UI translation not found: " + id));
        uiTranslations.delete(row);
        audit.recordActor("ui.deleted", "ui_translation", id.longValue(), null);
    }
}
