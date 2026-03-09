package com.example.demo.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.model.Appointment;
@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // Find appointments by patient name
    List<Appointment> findByPatientNameIgnoreCase(String patientName);
    // Find appointments by status
    List<Appointment> findByStatus(String status);
    // Find appointments by doctor name
    List<Appointment> findByDoctorNameIgnoreCase(String doctorName);
    // Find appointments by patient name containing
    List<Appointment> findByPatientNameContainingIgnoreCase(String patientName);
}
