package ge.opes.api.content;

import ge.opes.api.domain.Media;
import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;

public final class MediaUrls {

    public static final String PUBLIC_PREFIX = "/media/";

    private MediaUrls() {
    }

    public static String of(Media media) {
        if (media == null || media.getStoragePath() == null) {
            return null;
        }
        return PUBLIC_PREFIX + UriUtils.encodePathSegment(media.getStoragePath(), StandardCharsets.UTF_8);
    }
}
