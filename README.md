# Hospital Appointment Management System

A full-stack web application for managing hospital appointments with complete CRUD operations, search functionality, and persistent MySQL database storage.

## Features

- **Add Appointments** - Create new appointments with patient and doctor details
- **View All Appointments** - Display all appointments in a responsive table
- **Search** - Search appointments by patient name
- **Filter** - Filter appointments by status (Scheduled, Completed, Cancelled)
- **Update** - Edit appointment details
- **Delete** - Remove appointments from the system
- **Mark Completed** - Change appointment status to completed
- **Persistent Storage** - All data saved in MySQL database
- **Responsive Design** - Works on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **Java 17** - Programming language
- **Spring Boot 4.0.3** - Framework
- **Spring Data JPA** - ORM and data access
- **Hibernate** - Object-relational mapping
- **MySQL 8.0** - Database

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with Flexbox
- **JavaScript ES6+** - Interactivity
- **Fetch API** - Backend integration

### Tools
- **Maven** - Build tool
- **Tomcat** - Embedded server (port 8080)

## Prerequisites

Before running the application, ensure you have:

- Java JDK 17 or higher
- MySQL 8.0 or higher
- Maven 3.6+

## Installation

### 1. Clone or Download Project

```bash
git clone <repository-url>
cd demo
```

### 2. Create MySQL Database

```powershell
mysql -u root -p

CREATE DATABASE hospital_ap;
CREATE USER 'appuser'@'localhost' IDENTIFIED BY 'appuser@123';
GRANT ALL PRIVILEGES ON hospital_ap.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Build Project

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-19"
.\mvnw.cmd clean install -DskipTests
```

### 4. Run Application

```powershell
.\mvnw.cmd spring-boot:run
```

Application will start on `http://localhost:8080`

## Usage

### Access the Application

**Frontend:** http://localhost:8080/

### API Endpoints

```
POST   /api/appointments              - Create appointment
GET    /api/appointments              - Get all appointments
GET    /api/appointments/{id}         - Get appointment by ID
PUT    /api/appointments/{id}         - Update appointment
DELETE /api/appointments/{id}         - Delete appointment
GET    /api/appointments/search/patient/{name}  - Search by patient name
GET    /api/appointments/filter/status/{status} - Filter by status
PUT    /api/appointments/{id}/complete          - Mark as completed
GET    /api/appointments/doctor/{name}          - Get by doctor name
```

## Appointment Fields

| Field | Type | Required |
|-------|------|----------|
| appointmentId | Long | Auto-generated |
| patientName | String | Yes |
| doctorName | String | Yes |
| specialization | String | No |
| appointmentDate | String | Yes |
| appointmentTime | String | Yes |
| consultationFee | Double | No |
| status | String | Default: Scheduled |
| createdDateTime | LocalDateTime | Auto-generated |

## Database Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_ap
spring.datasource.username=appuser
spring.datasource.password=appuser@123
spring.jpa.hibernate.ddl-auto=update
```

## Verify Database

```powershell
$mysql = "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
& $mysql -u appuser -pappuser@123 hospital_ap -e "SELECT * FROM appointments;"
```

## Project Structure

```
demo/
├── src/
│   ├── main/
│   │   ├── java/com/example/demo/
│   │   │   ├── model/
│   │   │   │   └── Appointment.java
│   │   │   ├── controller/
│   │   │   │   └── AppointmentController.java
│   │   │   ├── service/
│   │   │   │   └── AppointmentService.java
│   │   │   ├── repository/
│   │   │   │   └── AppointmentRepository.java
│   │   │   └── DemoApplication.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── styles.css
│   │       │   └── script.js
│   │       └── application.properties
│   └── test/
├── pom.xml
└── target/

```

## Key Classes

### Appointment.java (Model)
JPA entity with validation annotations for patient name, doctor name, and appointment date.

### AppointmentService.java (Service)
Business logic layer handling all CRUD operations, search, and filter operations.

### AppointmentRepository.java (Repository)
Spring Data JPA repository with custom query methods for searching and filtering.

### AppointmentController.java (Controller)
REST controller with 9 endpoints supporting JSON requests/responses and proper HTTP status codes.

## Validation

**Server-Side:**
- Patient Name: Required (NotBlank)
- Doctor Name: Required (NotBlank)
- Appointment Date: Required (NotNull)
- Returns HTTP 400 with error messages for invalid data

**Client-Side:**
- Form validation before submission
- Field error messages displayed inline
- Real-time validation feedback

## Error Handling

All endpoints return standardized JSON responses:

```json
{
  "success": true/false,
  "message": "descriptive message",
  "data": {}
}
```

HTTP Status Codes:
- `201 CREATED` - Appointment created
- `200 OK` - Success
- `400 BAD_REQUEST` - Validation error
- `404 NOT_FOUND` - Appointment not found
- `500 INTERNAL_SERVER_ERROR` - Server error

## Features in Detail

### Add Appointment
- Fill form with appointment details
- Client-side and server-side validation
- Auto-generates ID and timestamp
- Default status: Scheduled

### View All
- Displays all appointments in responsive table
- Shows appointment ID, patient, doctor, date, time, fee, and status
- Status displayed with color-coded badges

### Search
- Case-insensitive patient name search
- Real-time results update

### Filter
- Filter by status: Scheduled, Completed, Cancelled
- Shows count of filtered results

### Edit
- Modal form for updating appointment
- Preserves creation timestamp
- Updates modification metadata

### Delete
- Removes appointment from database
- Cascades delete operation
- Updates table immediately

### Mark Completed
- Changes appointment status to Completed
- Visual indicator in UI
- Updates database instantly

## Testing the API

### Using cURL

```bash
curl -X GET http://localhost:8080/api/appointments

curl -X POST http://localhost:8080/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "John Doe",
    "doctorName": "Dr. Smith",
    "specialization": "Cardiology",
    "appointmentDate": "2026-03-20",
    "appointmentTime": "10:30",
    "consultationFee": 500
  }'
```

### Using Postman

1. Import the endpoints from API documentation
2. Test each endpoint with sample data
3. Verify database changes

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL service is running
- Verify credentials in application.properties
- Check database and user exist

### Build Fails
- Set JAVA_HOME environment variable
- Clear Maven cache: `mvn clean`
- Ensure dependencies are downloaded

### Port 8080 Already in Use
- Stop existing Java process: `Get-Process java | Stop-Process`
- Change port in application.properties

### No Data Appears
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh page (Ctrl+F5)
- Check database with MySQL command

## Performance

- Responsive UI updates without page reload
- Efficient database queries with indexes
- Optimized CSS and JavaScript
- Minimal API response times

## Security

- Input validation on client and server
- SQL injection protection via JPA
- CORS enabled for cross-origin requests
- Proper exception handling

## Future Enhancements

- User authentication and authorization
- Email notifications for appointments
- Doctor availability scheduling
- Patient and doctor dashboards
- Payment integration
- SMS reminders
- Appointment ratings and reviews

## License

This project is open source and available for educational purposes.

## Author

Developed as a full-stack web application demonstrating:
- Object-Oriented Programming principles
- MVC architecture pattern
- RESTful API design
- Database integration
- Responsive web design
- Frontend-backend integration

## Support

For issues or questions:
1. Check application.properties configuration
2. Verify MySQL database and user exist
3. Review console logs for error messages
4. Ensure all prerequisites are installed

---

**Status:** Production Ready ✅

Application running on http://localhost:8080/
