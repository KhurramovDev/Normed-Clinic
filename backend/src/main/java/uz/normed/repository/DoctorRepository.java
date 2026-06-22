package uz.normed.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import uz.normed.entity.Doctor;
import java.util.List;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    List<Doctor> findAllByActiveTrueOrderBySortOrderAscFullNameAsc();
    List<Doctor> findAllByOrderBySortOrderAscFullNameAsc();
}
