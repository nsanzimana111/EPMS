# Employee Payroll Management System (EPMS)

A full-stack web application for managing employee information, departments, and payroll records with comprehensive reporting capabilities.

## Project Structure

```
EPMS/
├── backend-project/          # Node.js/Express backend
│   ├── routes/
│   │   ├── auth.js          # Authentication endpoints
│   │   ├── department.js    # Department CRUD operations
│   │   ├── employee.js      # Employee CRUD operations
│   │   ├── salary.js        # Salary CRUD operations
│   │   └── reports.js       # Report generation endpoints
│   ├── db.js                # Database connection configuration
│   ├── server.js            # Main server file
│   ├── .env                 # Environment variables
│   └── package.json         # Backend dependencies
│
├── frontend-project/         # React.js frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx    # Login/Register page
│   │   │   ├── Dashboard.jsx # Dashboard page
│   │   │   ├── Employees.jsx # Employee management
│   │   │   ├── Departments.jsx # Department management
│   │   │   ├── Salaries.jsx # Salary management
│   │   │   └── Reports.jsx  # Reports page
│   │   ├── components/
│   │   │   └── Navbar.jsx   # Navigation component
│   │   ├── api.js           # Axios API service
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   ├── postcss.config.js    # PostCSS configuration
│   └── package.json         # Frontend dependencies
│
├── db.sql                   # Database schema and setup
├── EPMS_ERD.d2             # Entity Relationship Diagram (D2 format)
├── EPMS_ERD.png            # Entity Relationship Diagram (PNG)
└── EPMS_ERD_text.txt       # Entity Relationship Diagram (Text format)
```

## Database Schema

### Department Table
- **departmentCode** (PK): VARCHAR(10) - Unique department identifier
- **departmentName**: VARCHAR(100) - Name of the department

### Employee Table
- **employeeNumber** (PK): VARCHAR(10) - Unique employee identifier
- **firstName**: VARCHAR(50) - Employee's first name
- **lastName**: VARCHAR(50) - Employee's last name
- **address**: VARCHAR(255) - Employee's address
- **position**: VARCHAR(100) - Job position
- **telephone**: VARCHAR(20) - Contact number
- **gender**: ENUM('Male', 'Female', 'Other') - Gender
- **hiredDate**: DATE - Date of hire
- **departmentCode** (FK): VARCHAR(10) - Reference to Department

### Salary Table
- **salaryId** (PK): INT AUTO_INCREMENT - Unique salary record identifier
- **employeeNumber** (FK): VARCHAR(10) - Reference to Employee
- **grossSalary**: DECIMAL(10, 2) - Gross salary amount
- **totalDeduction**: DECIMAL(10, 2) - Total deductions
- **netSalary**: DECIMAL(10, 2) - Calculated net salary (Gross - Deduction)
- **monthOfPayment**: DATE - Payment date

## Features

### Authentication
- User login and registration
- Session management with localStorage
- Protected routes

### Department Management
- Create new departments
- View all departments
- Update department information
- Delete departments

### Employee Management
- Create new employee records
- View all employees with department information
- Update employee details
- Delete employee records

### Salary Management
- Create salary records
- View all salary records
- Update salary information
- Delete salary records
- Automatic net salary calculation

### Reports
- **Daily Report**: Salary records for a specific date
- **Weekly Report**: Salary records for a date range
- **Monthly Report**: Salary records for a specific month and year
- **Employee Report**: All salary records for a specific employee
- **Department Report**: Salary records for a specific department
- Summary statistics (Total Gross, Total Deduction, Total Net)

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MySQL**: Database
- **mysql2/promise**: MySQL client with promise support
- **CORS**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management

### Frontend
- **React.js**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Build tool and dev server

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Backend Setup

1. Navigate to backend-project directory:
```bash
cd backend-project
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=EPMS
NODE_ENV=development
```

4. Create the database:
```bash
mysql -u root -p < ../db.sql
```

5. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend-project directory:
```bash
cd frontend-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/:code` - Get department by code
- `POST /api/departments` - Create department
- `PUT /api/departments/:code` - Update department
- `DELETE /api/departments/:code` - Delete department

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:number` - Get employee by number
- `POST /api/employees` - Create employee
- `PUT /api/employees/:number` - Update employee
- `DELETE /api/employees/:number` - Delete employee

### Salaries
- `GET /api/salaries` - Get all salary records
- `GET /api/salaries/:id` - Get salary record by ID
- `POST /api/salaries` - Create salary record
- `PUT /api/salaries/:id` - Update salary record
- `DELETE /api/salaries/:id` - Delete salary record

### Reports
- `GET /api/reports/daily/:date` - Daily report
- `GET /api/reports/weekly/:startDate/:endDate` - Weekly report
- `GET /api/reports/monthly/:year/:month` - Monthly report
- `GET /api/reports/employee/:employeeNumber` - Employee report
- `GET /api/reports/department/:departmentCode` - Department report

## Demo Credentials

- **Username**: admin
- **Password**: admin123

## Usage Guide

### Login
1. Open the application at `http://localhost:3000`
2. Enter credentials (admin/admin123 for demo)
3. Click Login or Register for new account

### Dashboard
- View summary statistics
- Quick links to all main features

### Managing Employees
1. Click "Employees" in navigation
2. Click "Add Employee" to create new record
3. Fill in all required fields
4. Click "Create Employee"
5. Edit or delete existing employees using action buttons

### Managing Departments
1. Click "Departments" in navigation
2. Click "Add Department" to create new record
3. Enter department code and name
4. Click "Create Department"
5. Edit or delete using action buttons

### Managing Salaries
1. Click "Salaries" in navigation
2. Click "Add Salary Record" to create new record
3. Select employee and enter salary details
4. Net salary is automatically calculated
5. Click "Create Salary Record"
6. Edit or delete using action buttons

### Generating Reports
1. Click "Reports" in navigation
2. Select report type (Daily, Weekly, Monthly, Employee, Department)
3. Enter required filters
4. Click "Generate Report"
5. View summary statistics and detailed records

## Features Implementation

### CRUD Operations
- **Create (Insert)**: Implemented for all three tables (Employee, Department, Salary)
- **Read (Retrieve)**: Implemented for all tables
- **Update**: Implemented for all tables
- **Delete**: Implemented for all tables

### Data Validation
- Required field validation
- Email and phone format validation
- Date validation
- Numeric validation for salary fields

### Responsive Design
- Mobile-friendly interface using Tailwind CSS
- Responsive tables and forms
- Adaptive grid layouts
- Mobile navigation support

### Error Handling
- Try-catch blocks for all API calls
- User-friendly error messages
- Validation feedback
- Network error handling

## Security Considerations

- Environment variables for sensitive data
- CORS configuration for API security
- Input validation on both frontend and backend
- Protected routes requiring authentication
- SQL injection prevention through parameterized queries

## Performance Optimization

- Connection pooling for database
- Efficient API endpoints
- Lazy loading of components
- Optimized database queries with joins
- Caching of department and employee data

## Future Enhancements

- Advanced search and filtering
- Export reports to PDF/Excel
- User role-based access control
- Audit logging
- Multi-language support
- Dark mode theme
- Email notifications
- Salary slip generation
- Tax calculation automation

## Troubleshooting

### Backend Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE EPMS;`

### Frontend Connection Issues
- Verify backend is running on port 5000
- Check CORS configuration
- Clear browser cache and localStorage

### Port Already in Use
- Change port in `.env` (backend) or `vite.config.js` (frontend)
- Or kill existing process using the port

## Support

For issues or questions, please refer to the documentation or check the console logs for detailed error messages.

## License

ISC License - See package.json for details

---

**Version**: 1.0.0  
**Last Updated**: June 2026
