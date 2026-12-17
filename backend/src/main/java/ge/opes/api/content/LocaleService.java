package ge.opes.api.content;

import ge.opes.api.domain.Locale;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.repository.LocaleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale.LanguageRange;

@Service
public class LocaleService {

    private final LocaleRepository repository;

    public LocaleService(LocaleRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Locale> activeLocales() {
        return repository.findByActiveTrueOrderBySortOrderAsc();
    }

    @Transactional(readOnly = true)
    public String defaultLocale() {
        return repository.findFirstByIsDefaultTrue()
                .or(() -> repository.findByActiveTrueOrderBySortOrderAsc().stream().findFirst())
                .map(Locale::getCode)
                .map(String::trim)
                .orElseThrow(() -> new IllegalStateException("No active locales configured"));
    }

    @Transactional(readOnly = true)
    public String resolve(String requested) {
        if (requested == null || requested.isBlank()) {
            return defaultLocale();
        }
        String code = requested.trim().toLowerCase(java.util.Locale.ROOT);
        return repository.findByCodeAndActiveTrue(code)
                .map(Locale::getCode)
                .map(String::trim)
                .orElseThrow(() -> new BadRequestException("Unsupported locale: " + requested));
    }

    public String resolveFromHeader(String acceptLanguage) {
        if (acceptLanguage == null || acceptLanguage.isBlank()) {
            return defaultLocale();
        }
        for (LanguageRange range : LanguageRange.parse(acceptLanguage)) {
            String tag = range.getRange();
            if (tag.length() >= 2) {
                String code = tag.substring(0, 2).toLowerCase(java.util.Locale.ROOT);
                if (repository.findByCodeAndActiveTrue(code).isPresent()) {
                    return code;
                }
            }
        }
        return defaultLocale();
    }
}
