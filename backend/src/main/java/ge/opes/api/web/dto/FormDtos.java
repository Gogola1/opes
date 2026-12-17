package ge.opes.api.web.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public final class FormDtos {

    private FormDtos() {
    }

    public record ConsultationForm(
            @NotBlank @Size(max = 150) String fullName,
            @Size(max = 200) String company,
            @NotBlank @Email @Size(max = 255) String email,
            @NotBlank @Size(max = 40) String phone,
            Integer serviceId,
            @NotNull LocalDate preferredDate,
            @NotBlank @Size(max = 40) String preferredTime,
            @Size(max = 2000) String message,
            @Size(max = 2) String locale,
            @Size(max = 200) String sourcePage) {
    }

    public record ContactForm(
            @NotBlank @Size(max = 150) String name,
            @NotBlank @Email @Size(max = 255) String email,
            @Size(max = 200) String company,
            @NotBlank @Size(max = 2000) String message,
            @Size(max = 2) String locale) {
    }

    public record Receipt(Long id, String status) {
    }
}
