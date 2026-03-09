package com.example.demo.service;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.model.Appointment;
import com.example.demo.repository.AppointmentRepository;
@Service
public class AppointmentService {
    @Autowired
    private AppointmentRepository appointmentRepository;
    // Create a new appointment
    public Appointment createAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }
    // Get all appointments
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
    // Get appointment by ID
    public Optional<Appointment> getAppointmentById(Long appointmentId) {
        return appointmentRepository.findById(appointmentId);
    }
    // Update appointment
    public Appointment updateAppointment(Long appointmentId, Appointment appointmentDetails) {
        Optional<Appointment> appointment = appointmentRepository.findById(appointmentId);
        if (appointment.isPresent()) {
            Appointment existingAppointment = appointment.get();
            if (appointmentDetails.getPatientName() != null && !appointmentDetails.getPatientName().isEmpty()) {
                existingAppointment.setPatientName(appointmentDetails.getPatientName());
            }
            if (appointmentDetails.getDoctorName() != null && !appointmentDetails.getDoctorName().isEmpty()) {
                existingAppointment.setDoctorName(appointmentDetails.getDoctorName());
            }
            if (appointmentDetails.getSpecialization() != null && !appointmentDetails.getSpecialization().isEmpty()) {
                existingAppointment.setSpecialization(appointmentDetails.getSpecialization());
            }
            if (appointmentDetails.getAppointmentDate() != null && !appointmentDetails.getAppointmentDate().isEmpty()) {
                existingAppointment.setAppointmentDate(appointmentDetails.getAppointmentDate());
            }
            if (appointmentDetails.getAppointmentTime() != null && !appointmentDetails.getAppointmentTime().isEmpty()) {
                existingAppointment.setAppointmentTime(appointmentDetails.getAppointmentTime());
            }
            if (appointmentDetails.getConsultationFee() != null) {
                existingAppointment.setConsultationFee(appointmentDetails.getConsultationFee());
            }
            if (appointmentDetails.getStatus() != null && !appointmentDetails.getStatus().isEmpty()) {
                existingAppointment.setStatus(appointmentDetails.getStatus());
            }
            return appointmentRepository.save(existingAppointment);
        }
        return null;
    }
    // Delete appointment
    public boolean deleteAppointment(Long appointmentId) {
        if (appointmentRepository.existsById(appointmentId)) {
            appointmentRepository.deleteById(appointmentId);
            return true;
        }
        return false;
    }
    // Search appointments by patient name
    public List<Appointment> searchByPatientName(String patientName) {
        return appointmentRepository.findByPatientNameContainingIgnoreCase(patientName);
    }
    // Filter appointments by status
    public List<Appointment> filterByStatus(String status) {
        return appointmentRepository.findByStatus(status);
    }
    // Mark appointment as completed
    public Appointment markAsCompleted(Long appointmentId) {
        Optional<Appointment> appointment = appointmentRepository.findById(appointmentId);
        if (appointment.isPresent()) {
            Appointment existingAppointment = appointment.get();
            existingAppointment.setStatus("Completed");
            return appointmentRepository.save(existingAppointment);
        }
        return null;
    }
    // Get appointments by doctor name
    public List<Appointment> getAppointmentsByDoctorName(String doctorName) {
        return appointmentRepository.findByDoctorNameIgnoreCase(doctorName);
    }
}
