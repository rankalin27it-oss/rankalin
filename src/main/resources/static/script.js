
const API_BASE_URL = 'http;://localhost:8080/api/appointments';


const appointmentForm = document.getElementById('appointmentForm');
const editForm = document.getElementById('editForm');
const appointmentTableBody = document.getElementById('appointmentTableBody');
const appointmentTable = document.getElementById('appointmentTable');
const noData = document.getElementById('noData');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const editModal = document.getElementById('editModal');

let appointments = [];
let currentEditId = null;


document.addEventListener('DOMContentLoaded', function () {
    loadAllAppointments();

    
    appointmentForm.addEventListener('submit', handleAddAppointment);
    editForm.addEventListener('submit', handleEditAppointment);

    
    window.addEventListener('click', function (event) {
        if (event.target === editModal) {
            closeEditModal();
        }
    });
});




async function addAppointment(appointmentData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(appointmentData)
        });

        const result = await response.json();

        if (result.success) {
            showSuccessMessage(result.message);
            clearForm();
            loadAllAppointments();
            return true;
        } else {
            showErrorMessage(result.message);
            return false;
        }
    } catch (error) {
        console.error('Error adding appointment:', error);
        showErrorMessage('Error adding appointment: ' + error.message);
        return false;
    }
}


async function getAllAppointments() {
    try {
        const response = await fetch(API_BASE_URL);
        const result = await response.json();

        if (result.success) {
            appointments = result.data;
            return appointments;
        } else {
            console.error('Error fetching appointments:', result.message);
            return [];
        }
    } catch (error) {
        console.error('Error fetching appointments:', error);
        return [];
    }
}


async function getAppointmentById(appointmentId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${appointmentId}`);
        const result = await response.json();

        if (result.success) {
            return result.data;
        } else {
            console.error('Error fetching appointment:', result.message);
            return null;
        }
    } catch (error) {
        console.error('Error fetching appointment:', error);
        return null;
    }
}


async function updateAppointment(appointmentId, appointmentData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${appointmentId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(appointmentData)
        });

        const result = await response.json();

        if (result.success) {
            showSuccessMessage(result.message);
            closeEditModal();
            loadAllAppointments();
            return true;
        } else {
            showErrorMessage(result.message);
            return false;
        }
    } catch (error) {
        console.error('Error updating appointment:', error);
        showErrorMessage('Error updating appointment: ' + error.message);
        return false;
    }
}


async function deleteAppointment(appointmentId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${appointmentId}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showSuccessMessage(result.message);
            loadAllAppointments();
            return true;
        } else {
            showErrorMessage(result.message);
            return false;
        }
    } catch (error) {
        console.error('Error deleting appointment:', error);
        showErrorMessage('Error deleting appointment: ' + error.message);
        return false;
    }
}


async function markAsCompleted(appointmentId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${appointmentId}/complete`, {
            method: 'PUT'
        });

        const result = await response.json();

        if (result.success) {
            showSuccessMessage(result.message);
            loadAllAppointments();
            return true;
        } else {
            showErrorMessage(result.message);
            return false;
        }
    } catch (error) {
        console.error('Error marking appointment as completed:', error);
        showErrorMessage('Error marking appointment as completed: ' + error.message);
        return false;
    }
}


async function searchAppointments() {
    const patientName = document.getElementById('searchPatientName').value.trim();

    if (!patientName) {
        showErrorMessage('Please enter a patient name to search');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/search/patient/${patientName}`);
        const result = await response.json();

        if (result.success) {
            appointments = result.data;
            renderAppointmentsTable(appointments);
            clearMessages();
        } else {
            showErrorMessage(result.message);
        }
    } catch (error) {
        console.error('Error searching appointments:', error);
        showErrorMessage('Error searching appointments: ' + error.message);
    }
}


async function filterAppointments() {
    const status = document.getElementById('filterStatus').value;

    if (!status) {
        loadAllAppointments();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/filter/status/${status}`);
        const result = await response.json();

        if (result.success) {
            appointments = result.data;
            renderAppointmentsTable(appointments);
            clearMessages();
        } else {
            showErrorMessage(result.message);
        }
    } catch (error) {
        console.error('Error filtering appointments:', error);
        showErrorMessage('Error filtering appointments: ' + error.message);
    }
}




async function loadAllAppointments() {
    const allAppointments = await getAllAppointments();
    appointments = allAppointments;
    renderAppointmentsTable(appointments);
    clearMessages();
    document.getElementById('searchPatientName').value = '';
    document.getElementById('filterStatus').value = '';
}


function renderAppointmentsTable(data) {
    if (!data || data.length === 0) {
        appointmentTable.style.display = 'none';
        noData.style.display = 'block';
        return;
    }

    appointmentTable.style.display = 'table';
    noData.style.display = 'none';

    appointmentTableBody.innerHTML = '';

    data.forEach((appointment) => {
        const row = createTableRow(appointment);
        appointmentTableBody.appendChild(row);
    });
}


function createTableRow(appointment) {
    const row = document.createElement('tr');

    
    if (appointment.status === 'Completed') {
        row.classList.add('completed');
    }

    const statusClass = `status-${appointment.status.toLowerCase()}`;
    const createdDate = formatDateTime(appointment.createdDateTime);

    row.innerHTML = `
        <td>${appointment.appointmentId}</td>
        <td>${appointment.patientName}</td>
        <td>${appointment.doctorName}</td>
        <td>${appointment.specialization || 'N/A'}</td>
        <td>${appointment.appointmentDate}</td>
        <td>${appointment.appointmentTime}</td>
        <td>$${appointment.consultationFee ? appointment.consultationFee.toFixed(2) : '0.00'}</td>
        <td><span class="status-badge ${statusClass}">${appointment.status}</span></td>
        <td>${createdDate}</td>
        <td>
            <div class="table-actions">
                <button class="btn btn-edit btn-sm" onclick="openEditModal(${appointment.appointmentId})">Edit</button>
                <button class="btn ${appointment.status === 'Completed' ? 'btn-secondary' : 'btn-completed'} btn-sm" 
                        onclick="confirmMarkCompleted(${appointment.appointmentId})" 
                        ${appointment.status === 'Completed' ? 'disabled' : ''}>
                    Complete
                </button>
                <button class="btn btn-delete btn-sm" onclick="confirmDelete(${appointment.appointmentId})">Delete</button>
            </div>
        </td>
    `;

    return row;
}


function formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'N/A';
    try {
        const date = new Date(dateTimeString);
        return date.toLocaleString();
    } catch {
        return dateTimeString;
    }
}




async function handleAddAppointment(event) {
    event.preventDefault();

    
    if (!validateAddForm()) {
        return;
    }

    const appointmentData = {
        patientName: document.getElementById('patientName').value.trim(),
        doctorName: document.getElementById('doctorName').value.trim(),
        specialization: document.getElementById('specialization').value.trim() || 'N/A',
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        consultationFee: parseFloat(document.getElementById('consultationFee').value) || 0,
        status: 'Scheduled'
    };

    const success = await addAppointment(appointmentData);

    if (success) {
        appointmentForm.reset();
    }
}


async function handleEditAppointment(event) {
    event.preventDefault();

    if (!validateEditForm()) {
        return;
    }

    const appointmentData = {
        patientName: document.getElementById('editPatientName').value.trim(),
        doctorName: document.getElementById('editDoctorName').value.trim(),
        specialization: document.getElementById('editSpecialization').value.trim() || 'N/A',
        appointmentDate: document.getElementById('editAppointmentDate').value,
        appointmentTime: document.getElementById('editAppointmentTime').value,
        consultationFee: parseFloat(document.getElementById('editConsultationFee').value) || 0
    };

    const success = await updateAppointment(currentEditId, appointmentData);

    if (success) {
        editForm.reset();
    }
}




function validateAddForm() {
    clearFieldErrors();
    let isValid = true;

    const patientName = document.getElementById('patientName').value.trim();
    if (!patientName) {
        showFieldError('patientNameError', 'Patient name is required');
        isValid = false;
    }

    const doctorName = document.getElementById('doctorName').value.trim();
    if (!doctorName) {
        showFieldError('doctorNameError', 'Doctor name is required');
        isValid = false;
    }

    const appointmentDate = document.getElementById('appointmentDate').value;
    if (!appointmentDate) {
        showFieldError('appointmentDateError', 'Appointment date is required');
        isValid = false;
    }

    const appointmentTime = document.getElementById('appointmentTime').value;
    if (!appointmentTime) {
        showFieldError('appointmentTimeError', 'Appointment time is required');
        isValid = false;
    }

    return isValid;
}


function validateEditForm() {
    let isValid = true;

    const patientName = document.getElementById('editPatientName').value.trim();
    if (!patientName) {
        isValid = false;
        showErrorMessage('Patient name is required');
    }

    const doctorName = document.getElementById('editDoctorName').value.trim();
    if (!doctorName) {
        isValid = false;
        showErrorMessage('Doctor name is required');
    }

    return isValid;
}


function showFieldError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.add('show');
    }
}


function clearFieldErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach((element) => {
        element.textContent = '';
        element.classList.remove('show');
    });
}




async function openEditModal(appointmentId) {
    currentEditId = appointmentId;
    const appointment = await getAppointmentById(appointmentId);

    if (appointment) {
        document.getElementById('editAppointmentId').value = appointment.appointmentId;
        document.getElementById('editPatientName').value = appointment.patientName;
        document.getElementById('editDoctorName').value = appointment.doctorName;
        document.getElementById('editSpecialization').value = appointment.specialization || '';
        document.getElementById('editAppointmentDate').value = appointment.appointmentDate;
        document.getElementById('editAppointmentTime').value = appointment.appointmentTime;
        document.getElementById('editConsultationFee').value = appointment.consultationFee || 0;

        editModal.style.display = 'block';
    }
}


function closeEditModal() {
    editModal.style.display = 'none';
    editForm.reset();
    currentEditId = null;
}




function confirmDelete(appointmentId) {
    if (confirm('Are you sure you want to delete this appointment?')) {
        deleteAppointment(appointmentId);
    }
}


function confirmMarkCompleted(appointmentId) {
    if (confirm('Are you sure you want to mark this appointment as completed?')) {
        markAsCompleted(appointmentId);
    }
}




function showSuccessMessage(message) {
    successMessage.textContent = message;
    successMessage.style.display = 'block';
    errorMessage.style.display = 'none';

    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}


function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    successMessage.style.display = 'none';

    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}


function clearMessages() {
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
}


function clearForm() {
    appointmentForm.reset();
    clearFieldErrors();
}

