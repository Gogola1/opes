package ge.opes.api.web.publicapi;

import ge.opes.api.publicapi.FormService;
import ge.opes.api.web.dto.FormDtos;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
public class PublicFormController {

    private final FormService forms;

    public PublicFormController(FormService forms) {
        this.forms = forms;
    }

    @PostMapping("/consultations")
    @ResponseStatus(HttpStatus.CREATED)
    public FormDtos.Receipt consultation(@Valid @RequestBody FormDtos.ConsultationForm form,
                                         HttpServletRequest http) {
        return forms.submitConsultation(form, http);
    }

    @PostMapping("/contact-messages")
    @ResponseStatus(HttpStatus.CREATED)
    public FormDtos.Receipt contact(@Valid @RequestBody FormDtos.ContactForm form,
                                    HttpServletRequest http) {
        return forms.submitContact(form, http);
    }
}
