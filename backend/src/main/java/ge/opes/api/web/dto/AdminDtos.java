package ge.opes.api.web.dto;

import ge.opes.api.domain.BlogCategoryTranslation;
import ge.opes.api.domain.BlogPostTranslation;
import ge.opes.api.domain.ExpertiseTranslation;
import ge.opes.api.domain.MediaTranslation;
import ge.opes.api.domain.NewsItemTranslation;
import ge.opes.api.domain.NewsTypeTranslation;
import ge.opes.api.domain.PageSectionItemTranslation;
import ge.opes.api.domain.PageSectionTranslation;
import ge.opes.api.domain.PageTranslation;
import ge.opes.api.domain.ServiceItemTranslation;
import ge.opes.api.domain.ServiceTranslation;
import ge.opes.api.domain.TeamMemberTranslation;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public final class AdminDtos {

    private AdminDtos() {
    }

    public record PageUpsert(
            String status,
            Integer sortOrder,
            LocalDateTime publishedAt,
            Integer ogImageId,
            Map<String, PageTranslation> translations,
            List<SectionUpsert> sections) {
    }

    public record SectionUpsert(
            Integer id,
            String sectionKey,
            String sectionType,
            Integer sortOrder,
            Boolean visible,
            Integer imageId,
            String linkPath,
            Map<String, PageSectionTranslation> translations,
            List<ItemUpsert> items) {
    }

    public record ItemUpsert(
            Integer id,
            String number,
            Integer sortOrder,
            Boolean visible,
            String linkPath,
            Map<String, PageSectionItemTranslation> translations) {
    }

    public record PageView(
            Integer id,
            String code,
            String status,
            boolean system,
            int sortOrder,
            LocalDateTime publishedAt,
            Integer ogImageId,
            LocalDateTime updatedAt,
            Map<String, PageTranslation> translations,
            List<SectionView> sections) {
    }

    public record SectionView(
            Integer id,
            String sectionKey,
            String sectionType,
            int sortOrder,
            boolean visible,
            Integer imageId,
            String linkPath,
            Map<String, PageSectionTranslation> translations,
            List<ItemView> items) {
    }

    public record ItemView(
            Integer id,
            String number,
            int sortOrder,
            boolean visible,
            String linkPath,
            Map<String, PageSectionItemTranslation> translations) {
    }

    public record ServiceUpsert(
            String code,
            String number,
            Integer imageId,
            String status,
            Integer sortOrder,
            LocalDateTime publishedAt,
            Map<String, ServiceTranslation> translations,
            List<ServiceItemUpsert> items) {
    }

    public record ServiceItemUpsert(
            Integer id,
            String kind,
            String number,
            Integer sortOrder,
            Map<String, ServiceItemTranslation> translations) {
    }

    public record ServiceView(
            Integer id,
            String code,
            String number,
            String status,
            int sortOrder,
            LocalDateTime publishedAt,
            Integer imageId,
            LocalDateTime updatedAt,
            Map<String, ServiceTranslation> translations,
            List<ServiceItemView> items) {
    }

    public record ServiceItemView(
            Integer id,
            String kind,
            String number,
            int sortOrder,
            Map<String, ServiceItemTranslation> translations) {
    }

    public record TeamUpsert(
            Integer photoId,
            String linkedinUrl,
            String status,
            Integer sortOrder,
            LocalDateTime publishedAt,
            Map<String, TeamMemberTranslation> translations,
            List<ExpertiseUpsert> expertise) {
    }

    public record ExpertiseUpsert(
            Integer id,
            Integer sortOrder,
            Map<String, ExpertiseTranslation> translations) {
    }

    public record TeamView(
            Integer id,
            String status,
            int sortOrder,
            LocalDateTime publishedAt,
            Integer photoId,
            String linkedinUrl,
            LocalDateTime updatedAt,
            Map<String, TeamMemberTranslation> translations,
            List<ExpertiseView> expertise) {
    }

    public record ExpertiseView(
            Integer id,
            int sortOrder,
            Map<String, ExpertiseTranslation> translations) {
    }

    public record BlogUpsert(
            Integer categoryId,
            Integer authorId,
            Integer imageId,
            String status,
            Boolean featured,
            LocalDateTime publishedAt,
            Map<String, BlogPostTranslation> translations) {
    }

    public record BlogView(
            Integer id,
            String status,
            boolean featured,
            LocalDateTime publishedAt,
            Integer categoryId,
            Integer authorId,
            Integer imageId,
            LocalDateTime updatedAt,
            Map<String, BlogPostTranslation> translations) {
    }

    public record NewsUpsert(
            Integer newsTypeId,
            Integer imageId,
            LocalDate publishedOn,
            String videoUrl,
            String videoDuration,
            String status,
            Boolean featured,
            Map<String, NewsItemTranslation> translations) {
    }

    public record NewsView(
            Integer id,
            String status,
            boolean featured,
            LocalDate publishedOn,
            Integer newsTypeId,
            Integer imageId,
            String videoUrl,
            String videoDuration,
            LocalDateTime updatedAt,
            Map<String, NewsItemTranslation> translations) {
    }

    public record CategoryUpsert(
            String code,
            Integer sortOrder,
            Map<String, BlogCategoryTranslation> translations) {
    }

    public record CategoryView(
            Integer id,
            String code,
            int sortOrder,
            Map<String, BlogCategoryTranslation> translations) {
    }

    public record NewsTypeUpsert(
            String code,
            Integer sortOrder,
            Map<String, NewsTypeTranslation> translations) {
    }

    public record NewsTypeView(
            Integer id,
            String code,
            int sortOrder,
            Map<String, NewsTypeTranslation> translations) {
    }

    public record SettingUpsert(
            List<SettingValue> values) {
    }

    public record SettingValue(String key, String locale, String value) {
    }

    public record SettingView(
            Integer id,
            String key,
            String locale,
            String value,
            LocalDateTime updatedAt) {
    }

    public record SocialUpsert(
            String platform,
            String url,
            Integer sortOrder,
            Boolean active) {
    }

    public record SocialView(
            Integer id,
            String platform,
            String url,
            int sortOrder,
            boolean active) {
    }

    public record RedirectUpsert(
            String fromPath,
            String toPath,
            Integer statusCode,
            Boolean active) {
    }

    public record RedirectView(
            Integer id,
            String fromPath,
            String toPath,
            int statusCode,
            boolean active) {
    }

    public record UiUpsert(
            String scope,
            String key,
            String locale,
            String value) {
    }

    public record UiView(
            Integer id,
            String scope,
            String key,
            String locale,
            String value,
            LocalDateTime updatedAt) {
    }

    public record MediaView(
            Integer id,
            String fileName,
            String url,
            String mimeType,
            long sizeBytes,
            Integer width,
            Integer height,
            LocalDateTime createdAt,
            Map<String, MediaTranslation> translations) {
    }

    public record MediaUpsert(
            Map<String, MediaTranslation> translations) {
    }

    public record InboxUpdate(
            String status,
            String internalNote) {
    }

    public record ConsultationView(
            Long id,
            String fullName,
            String company,
            String email,
            String phone,
            Integer serviceId,
            String serviceCode,
            LocalDate preferredDate,
            String preferredTime,
            String message,
            String localeCode,
            String status,
            String internalNote,
            Integer processedBy,
            LocalDateTime processedAt,
            String sourcePage,
            LocalDateTime createdAt) {
    }

    public record ContactView(
            Long id,
            String name,
            String email,
            String company,
            String message,
            String localeCode,
            String status,
            String internalNote,
            LocalDateTime createdAt) {
    }

    public record UserCreate(
            String email,
            String password,
            String fullName,
            String roleCode) {
    }

    public record UserUpdate(
            String fullName,
            String roleCode,
            Boolean active) {
    }

    public record UserPassword(String password) {
    }

    public record UserView(
            Integer id,
            String email,
            String fullName,
            String roleCode,
            boolean active,
            LocalDateTime lastLoginAt,
            LocalDateTime createdAt) {
    }

    public record AuditView(
            Long id,
            Integer userId,
            String userEmail,
            String action,
            String entityType,
            Long entityId,
            String details,
            String ipAddress,
            LocalDateTime createdAt) {
    }

    public record StatsView(
            long pages,
            long services,
            long teamMembers,
            long blogPosts,
            long newsItems,
            long mediaFiles,
            long newConsultations,
            long newContactMessages) {
    }
}
