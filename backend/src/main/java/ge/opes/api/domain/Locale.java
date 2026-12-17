package ge.opes.api.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "locales")
@Getter
@Setter
public class Locale {

    @Id
    @Column(name = "code", columnDefinition = "char(2)")
    private String code;

    @Column(name = "native_name", nullable = false, length = 60)
    private String nativeName;

    @Column(name = "is_default", nullable = false)
    private boolean isDefault;

    @Column(name = "is_active", nullable = false)
    private boolean active;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;
}
