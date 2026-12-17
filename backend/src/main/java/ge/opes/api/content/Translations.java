package ge.opes.api.content;

import java.util.Map;

public final class Translations {

    private Translations() {
    }

    public static <T> T pick(Map<String, T> translations, String locale, String fallbackLocale) {
        if (translations == null || translations.isEmpty()) {
            return null;
        }
        T value = translations.get(locale);
        if (value == null && fallbackLocale != null) {
            value = translations.get(fallbackLocale);
        }
        if (value == null) {
            value = translations.values().iterator().next();
        }
        return value;
    }
}
