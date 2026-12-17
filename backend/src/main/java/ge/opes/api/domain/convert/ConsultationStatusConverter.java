package ge.opes.api.domain.convert;

import ge.opes.api.domain.ConsultationStatus;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class ConsultationStatusConverter extends LowerCaseEnumConverter<ConsultationStatus> {

    public ConsultationStatusConverter() {
        super(ConsultationStatus.class);
    }
}
