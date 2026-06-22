package uz.normed.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AppointmentDTO {

    @NotBlank(message = "Ism va familiya kiritilishi shart")
    private String fullName;

    @NotBlank(message = "Telefon raqam kiritilishi shart")
    @Pattern(regexp = "^[+]?[0-9]{9,15}$", message = "Telefon raqam noto'g'ri formatda")
    private String phone;

    private String specialty;
    private String message;
}
