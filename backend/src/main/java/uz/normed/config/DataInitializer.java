package uz.normed.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import uz.normed.entity.Doctor;
import uz.normed.entity.User;
import uz.normed.repository.DoctorRepository;
import uz.normed.repository.UserRepository;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // ── Default admin yaratish ──
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("normed2024"))
                    .role("ADMIN")
                    .fullName("Normed+ Administrator")
                    .enabled(true)
                    .build();
            userRepository.save(admin);
            log.info("✅ Default admin yaratildi: admin / normed2024");
        }

        // ── Default shifokorlar (agar bo'sh bo'lsa) ──
        if (doctorRepository.count() == 0) {
            doctorRepository.save(Doctor.builder()
                    .fullName("O'ktamov Rustam Shuhratovich")
                    .specialty("Kardiologiya va Terapiya")
                    .phone("+998 90-008-20-28")
                    .bio("Yurak-qon tomir kasalliklari, gipertoniya va surunkali stress ta'sirlarini davolash bo'yicha mutaxassis.")
                    .workDays("Dushanba – Shanba")
                    .workHours("08:00 – 17:00")
                    .sortOrder(1)
                    .active(true)
                    .build());
            doctorRepository.save(Doctor.builder()
                    .fullName("Nevropatolog shifokor")
                    .specialty("Nevrologiya")
                    .bio("Insultdan keyingi reabilitatsiya, radikulit, bosh og'rig'i va asab tizimi kasalliklarini davolash.")
                    .workDays("Dushanba – Shanba")
                    .workHours("08:00 – 17:00")
                    .sortOrder(2)
                    .active(true)
                    .build());
            log.info("✅ Default shifokorlar yaratildi");
        }
    }
}
