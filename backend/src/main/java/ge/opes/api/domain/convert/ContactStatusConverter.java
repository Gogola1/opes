package ge.opes.api.domain.convert;

import ge.opes.api.domain.ContactStatus;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class ContactStatusConverter extends LowerCaseEnumConverter<ContactStatus> {

    public ContactStatusConverter() {
        super(ContactStatus.class);
    }
}
