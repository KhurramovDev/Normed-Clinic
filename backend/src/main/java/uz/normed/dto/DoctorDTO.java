package uz.normed.dto;

import lombok.Data;

@Data
public class DoctorDTO {
    private String fullName;
    private String specialty;
    private String phone;
    private String bio;
    private String imageUrl;
    private String workDays;
    private String workHours;
    private Boolean active;
    private Integer sortOrder;
}
