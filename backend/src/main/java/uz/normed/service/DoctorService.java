package uz.normed.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import uz.normed.dto.DoctorDTO;
import uz.normed.entity.Doctor;
import uz.normed.repository.DoctorRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DoctorService {

    private final DoctorRepository repo;

    public List<Doctor> getAll() {
        return repo.findAllByOrderBySortOrderAscFullNameAsc();
    }

    public List<Doctor> getAllActive() {
        return repo.findAllByActiveTrueOrderBySortOrderAscFullNameAsc();
    }

    public Doctor getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Shifokor topilmadi: " + id));
    }

    public Doctor create(DoctorDTO dto) {
        Doctor doctor = Doctor.builder()
                .fullName(dto.getFullName())
                .specialty(dto.getSpecialty())
                .phone(dto.getPhone())
                .bio(dto.getBio())
                .imageUrl(dto.getImageUrl())
                .workDays(dto.getWorkDays() != null ? dto.getWorkDays() : "Dushanba – Shanba")
                .workHours(dto.getWorkHours() != null ? dto.getWorkHours() : "08:00 – 17:00")
                .active(dto.getActive() != null ? dto.getActive() : true)
                .sortOrder(dto.getSortOrder() != null ? dto.getSortOrder() : 0)
                .build();
        return repo.save(doctor);
    }

    public Doctor update(Long id, DoctorDTO dto) {
        Doctor doctor = getById(id);
        if (dto.getFullName()  != null) doctor.setFullName(dto.getFullName());
        if (dto.getSpecialty() != null) doctor.setSpecialty(dto.getSpecialty());
        if (dto.getPhone()     != null) doctor.setPhone(dto.getPhone());
        if (dto.getBio()       != null) doctor.setBio(dto.getBio());
        if (dto.getImageUrl()  != null) doctor.setImageUrl(dto.getImageUrl());
        if (dto.getWorkDays()  != null) doctor.setWorkDays(dto.getWorkDays());
        if (dto.getWorkHours() != null) doctor.setWorkHours(dto.getWorkHours());
        if (dto.getActive()    != null) doctor.setActive(dto.getActive());
        if (dto.getSortOrder() != null) doctor.setSortOrder(dto.getSortOrder());
        return repo.save(doctor);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
