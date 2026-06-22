package uz.normed.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import uz.normed.dto.AppointmentDTO;
import uz.normed.entity.Appointment;
import uz.normed.repository.AppointmentRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository repo;
    private final TelegramService telegramService;

    public Appointment create(AppointmentDTO dto) {
        Appointment appointment = Appointment.builder()
                .fullName(dto.getFullName())
                .phone(dto.getPhone())
                .specialty(dto.getSpecialty())
                .message(dto.getMessage())
                .status("NEW")
                .build();
        Appointment saved = repo.save(appointment);
        telegramService.sendNewAppointmentNotification(saved);
        return saved;
    }

    public List<Appointment> getAll() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    public List<Appointment> getByStatus(String status) {
        return repo.findByStatusOrderByCreatedAtDesc(status);
    }

    public Appointment updateStatus(Long id, String status) {
        Appointment appt = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Ariza topilmadi: " + id));
        appt.setStatus(status.toUpperCase());
        return repo.save(appt);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
