package ge.opes.api.admin;

import ge.opes.api.audit.AuditService;
import ge.opes.api.config.OpesProperties;
import ge.opes.api.content.MediaUrls;
import ge.opes.api.domain.Media;
import ge.opes.api.error.BadRequestException;
import ge.opes.api.error.NotFoundException;
import ge.opes.api.repository.MediaRepository;
import ge.opes.api.security.SecurityUtils;
import ge.opes.api.web.dto.AdminDtos;
import ge.opes.api.web.dto.PageResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Service
public class MediaService {

    private static final long MAX_BYTES = 15L * 1024 * 1024;
    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg", "image/png", "image/webp", "image/avif");
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("jpg", "jpeg", "png", "webp", "avif");

    private final MediaRepository media;
    private final AuditService audit;
    private final Path storageRoot;

    public MediaService(MediaRepository media, AuditService audit, OpesProperties properties) {
        this.media = media;
        this.audit = audit;
        this.storageRoot = Path.of(properties.media().storageDir()).toAbsolutePath().normalize();
    }

    @Transactional(readOnly = true)
    public PageResponse<AdminDtos.MediaView> list(Pageable pageable) {
        Page<Media> page = media.findAllByOrderByCreatedAtDesc(pageable);
        return PageResponse.of(page, this::view);
    }

    @Transactional
    public AdminDtos.MediaView upload(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("File is required");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new BadRequestException("File exceeds the 15 MB limit");
        }
        String contentType = file.getContentType() == null ? "" : file.getContentType().toLowerCase(Locale.ROOT);
        if (!ALLOWED_TYPES.contains(contentType)) {
            throw new BadRequestException("Only JPEG, PNG, WebP or AVIF images are allowed");
        }
        String original = file.getOriginalFilename() == null ? "image" : file.getOriginalFilename();
        String extension = extensionOf(original, contentType);
        String storedName = UUID.randomUUID() + "." + extension;
        Path target = storageRoot.resolve(storedName).normalize();
        if (!target.startsWith(storageRoot)) {
            throw new BadRequestException("Invalid file name");
        }
        try {
            Files.createDirectories(storageRoot);
            try (InputStream in = file.getInputStream()) {
                Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException e) {
            throw new BadRequestException("Could not store the uploaded file");
        }
        Media entity = new Media();
        entity.setFileName(safeOriginalName(original, extension));
        entity.setStoragePath(storedName);
        entity.setMimeType(contentType);
        entity.setSizeBytes(file.getSize());
        entity.setUploadedBy(SecurityUtils.currentUserId());
        applyDimensions(entity, target);
        Media saved = media.save(entity);
        audit.recordActor("media.uploaded", "media", saved.getId().longValue(),
                Map.of("fileName", saved.getFileName()));
        return view(saved);
    }

    @Transactional
    public AdminDtos.MediaView update(Integer id, AdminDtos.MediaUpsert request) {
        Media entity = media.findById(id)
                .orElseThrow(() -> new NotFoundException("Media file not found: " + id));
        if (request.translations() != null) {
            entity.getTranslations().clear();
            entity.getTranslations().putAll(request.translations());
        }
        Media saved = media.save(entity);
        audit.recordActor("media.updated", "media", saved.getId().longValue(), null);
        return view(saved);
    }

    @Transactional
    public void delete(Integer id) {
        Media entity = media.findById(id)
                .orElseThrow(() -> new NotFoundException("Media file not found: " + id));
        media.delete(entity);
        Path target = storageRoot.resolve(entity.getStoragePath()).normalize();
        if (target.startsWith(storageRoot)) {
            try {
                Files.deleteIfExists(target);
            } catch (IOException ignored) {
                // file cleanup is best effort; the database row is the source of truth
            }
        }
        audit.recordActor("media.deleted", "media", id.longValue(), Map.of("fileName", entity.getFileName()));
    }

    private AdminDtos.MediaView view(Media entity) {
        return new AdminDtos.MediaView(
                entity.getId(),
                entity.getFileName(),
                MediaUrls.of(entity),
                entity.getMimeType(),
                entity.getSizeBytes(),
                entity.getWidth(),
                entity.getHeight(),
                entity.getCreatedAt(),
                new LinkedHashMap<>(entity.getTranslations()));
    }

    private static String extensionOf(String originalName, String contentType) {
        int dot = originalName.lastIndexOf('.');
        if (dot >= 0 && dot < originalName.length() - 1) {
            String ext = originalName.substring(dot + 1).toLowerCase(Locale.ROOT);
            if (ALLOWED_EXTENSIONS.contains(ext)) {
                return ext;
            }
        }
        return switch (contentType) {
            case "image/png" -> "png";
            case "image/webp" -> "webp";
            case "image/avif" -> "avif";
            default -> "jpg";
        };
    }

    private static String safeOriginalName(String originalName, String extension) {
        String name = originalName.replace('\\', '/');
        int slash = name.lastIndexOf('/');
        if (slash >= 0) {
            name = name.substring(slash + 1);
        }
        name = name.trim();
        if (name.isEmpty()) {
            name = "image." + extension;
        }
        return name.length() <= 255 ? name : name.substring(name.length() - 255);
    }

    private static void applyDimensions(Media entity, Path file) {
        try {
            BufferedImage image = ImageIO.read(file.toFile());
            if (image != null) {
                entity.setWidth(image.getWidth());
                entity.setHeight(image.getHeight());
            }
        } catch (IOException ignored) {
            // dimensions are optional metadata
        }
    }
}
