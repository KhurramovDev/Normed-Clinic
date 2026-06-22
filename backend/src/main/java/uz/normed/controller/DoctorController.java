package uz.normed.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import uz.normed.dto.DoctorDTO;
import uz.normed.entity.Doctor;
import uz.normed.service.DoctorService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {

    private final DoctorService service;

    // ── Public: active shifokorlar ──
    @GetMapping
    public ResponseEntity<List<Doctor>> getActive(
            @RequestParam(defaultValue = "false") boolean all) {
        return all
            ? ResponseEntity.ok(service.getAll())
            : ResponseEntity.ok(service.getAllActive());
    }

    // ── Public: bitta shifokor ──
    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    // ── Admin: yangi shifokor qo'shish ──
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Doctor> create(@RequestBody DoctorDTO dto) {
        return ResponseEntity.ok(service.create(dto));
    }

    // ── Admin: shifokor tahrirlash ──
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Doctor> update(@PathVariable Long id, @RequestBody DoctorDTO dto) {
        return ResponseEntity.ok(service.update(id, dto));
    }

    // ── Admin: shifokor o'chirish ──
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Boolean>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }
}
