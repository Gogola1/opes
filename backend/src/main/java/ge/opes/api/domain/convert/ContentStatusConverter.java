package ge.opes.api.domain.convert;

import ge.opes.api.domain.ContentStatus;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class ContentStatusConverter extends LowerCaseEnumConverter<ContentStatus> {

    public ContentStatusConverter() {
        super(ContentStatus.class);
    }
}
