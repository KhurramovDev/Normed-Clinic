package uz.normed.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import uz.normed.dto.AppointmentDTO;
import uz.normed.entity.Appointment;
import uz.normed.service.AppointmentService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService service;

    // ── Yangi ariza saqlash (Frontenddan keladi) ──
    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody AppointmentDTO dto) {
        Appointment saved = service.create(dto);
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Arizangiz qabul qilindi! Tez orada bog'lanamiz.",
                "id", saved.getId()
        ));
    }

    // ── Barcha arizalar (Admin uchun) ──
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Appointment>> getAll(
            @RequestParam(required = false) String status) {
        if (status != null && !status.isBlank()) {
            return ResponseEntity.ok(service.getByStatus(status));
        }
        return ResponseEntity.ok(service.getAll());
    }

    // ── Status yangilash (Admin) ──
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Appointment> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(service.updateStatus(id, body.get("status")));
    }

    // ── O'chirish (Admin) ──
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Boolean>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }
}
