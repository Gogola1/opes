package ge.opes.api.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class TeamMemberTranslation {

    @Column(name = "initials", length = 6)
    private String initials;

    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Column(name = "role", length = 150)
    private String role;

    @Column(name = "bio", length = 1200)
    private String bio;

    @Column(name = "photo_alt", length = 255)
    private String photoAlt;
}
