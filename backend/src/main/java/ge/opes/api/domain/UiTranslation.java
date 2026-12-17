package ge.opes.api.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Entity
@Table(name = "ui_translations")
@Getter
@Setter
public class UiTranslation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "scope", nullable = false, length = 40)
    private String scope;

    @Column(name = "translation_key", nullable = false, length = 120)
    private String translationKey;

    @Column(name = "locale_code", nullable = false, columnDefinition = "char(2)")
    private String localeCode;

    @Column(name = "value", nullable = false, length = 1000)
    private String value;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        updatedAt = LocalDateTime.now(ZoneOffset.UTC);
    }
}
