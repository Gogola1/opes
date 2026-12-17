package ge.opes.api.admin;

import ge.opes.api.domain.Media;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.repository.MediaRepository;
import org.springframework.stereotype.Component;

import java.util.Locale;

@Component
public class AdminSupport {

    private final MediaRepository media;

    public AdminSupport(MediaRepository media) {
        this.media = media;
    }

    public Media image(Integer imageId) {
        if (imageId == null) {
            return null;
        }
        return media.findById(imageId)
                .orElseThrow(() -> new BadRequestException("Unknown media file: " + imageId));
    }

    public static <E extends Enum<E>> E parseEnum(Class<E> type, String value, E fallback) {
        if (value == null || value.isBlank()) {
            return fallback;
        }
        try {
            return Enum.valueOf(type, value.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Unsupported value for " + type.getSimpleName() + ": " + value);
        }
    }

    public static String requireText(String value, String field) {
        if (value == null || value.isBlank()) {
            throw new BadRequestException(field + " is required");
        }
        return value.trim();
    }

    public static String blankToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
