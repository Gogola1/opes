package ge.opes.api.publicapi;

import ge.opes.api.content.LocaleService;
import ge.opes.api.content.Translations;
import ge.opes.api.domain.ContentStatus;
import ge.opes.api.domain.Page;
import ge.opes.api.domain.PageTranslation;
import ge.opes.api.domain.SiteSetting;
import ge.opes.api.domain.UiTranslation;
import ge.opes.api.repository.PageRepository;
import ge.opes.api.repository.RedirectRepository;
import ge.opes.api.repository.SiteSettingRepository;
import ge.opes.api.repository.SocialLinkRepository;
import ge.opes.api.repository.UiTranslationRepository;
import ge.opes.api.web.dto.SiteViews;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

@Service
public class SiteService {

    private final LocaleService locales;
    private final SiteSettingRepository settings;
    private final SocialLinkRepository socialLinks;
    private final PageRepository pages;
    private final UiTranslationRepository uiTranslations;
    private final RedirectRepository redirects;

    public SiteService(LocaleService locales,
                       SiteSettingRepository settings,
                       SocialLinkRepository socialLinks,
                       PageRepository pages,
                       UiTranslationRepository uiTranslations,
                       RedirectRepository redirects) {
        this.locales = locales;
        this.settings = settings;
        this.socialLinks = socialLinks;
        this.pages = pages;
        this.uiTranslations = uiTranslations;
        this.redirects = redirects;
    }

    @Transactional(readOnly = true)
    public List<SiteViews.LocaleView> locales() {
        return locales.activeLocales().stream()
                .map(locale -> new SiteViews.LocaleView(
                        locale.getCode().trim(), locale.getNativeName(), locale.isDefault()))
                .toList();
    }

    @Transactional(readOnly = true)
    public SiteViews.SettingsView settings(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        Map<String, Map<String, String>> grouped = new TreeMap<>();
        for (SiteSetting setting : settings.findAllByOrderBySettingKeyAsc()) {
            String key = setting.getLocaleCode() == null ? "" : setting.getLocaleCode().trim();
            grouped.computeIfAbsent(setting.getSettingKey(), ignored -> new LinkedHashMap<>())
                    .put(key, setting.getSettingValue());
        }
        Map<String, String> values = new LinkedHashMap<>();
        grouped.forEach((key, byLocale) -> {
            String value = byLocale.get(locale);
            if (value == null) {
                value = byLocale.get("");
            }
            if (value == null && !byLocale.isEmpty()) {
                value = byLocale.values().iterator().next();
            }
            if (value != null) {
                values.put(key, value);
            }
        });
        List<SiteViews.SocialLinkView> links = socialLinks.findByActiveTrueOrderBySortOrderAsc().stream()
                .map(link -> new SiteViews.SocialLinkView(link.getPlatform(), link.getUrl()))
                .toList();
        return new SiteViews.SettingsView(values, links);
    }

    @Transactional(readOnly = true)
    public List<SiteViews.NavigationItemView> navigation(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        String fallback = locales.defaultLocale();
        return pages.findByStatusOrderBySortOrderAsc(ContentStatus.PUBLISHED).stream()
                .map(page -> toNavigation(page, locale, fallback))
                .filter(java.util.Objects::nonNull)
                .toList();
    }

    @Transactional(readOnly = true)
    public SiteViews.UiStringsView uiStrings(String requestedLocale) {
        String locale = locales.resolve(requestedLocale);
        Map<String, Map<String, String>> scopes = new TreeMap<>();
        for (UiTranslation translation : uiTranslations.findByLocaleCodeOrderByScopeAscTranslationKeyAsc(locale)) {
            scopes.computeIfAbsent(translation.getScope(), ignored -> new LinkedHashMap<>())
                    .put(translation.getTranslationKey(), translation.getValue());
        }
        return new SiteViews.UiStringsView(locale, scopes);
    }

    @Transactional(readOnly = true)
    public List<SiteViews.RedirectView> redirects() {
        return redirects.findByActiveTrue().stream()
                .map(redirect -> new SiteViews.RedirectView(
                        redirect.getFromPath(), redirect.getToPath(), redirect.getStatusCode()))
                .toList();
    }

    private SiteViews.NavigationItemView toNavigation(Page page, String locale, String fallback) {
        PageTranslation translation = Translations.pick(page.getTranslations(), locale, fallback);
        if (translation == null) {
            return null;
        }
        String title = translation.getTitle() == null ? translation.getSlug() : translation.getTitle();
        return new SiteViews.NavigationItemView(page.getCode(), translation.getSlug(), title);
    }
}
