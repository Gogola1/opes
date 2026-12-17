package ge.opes.api.domain.convert;

import ge.opes.api.domain.ServiceItemKind;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class ServiceItemKindConverter extends LowerCaseEnumConverter<ServiceItemKind> {

    public ServiceItemKindConverter() {
        super(ServiceItemKind.class);
    }
}
