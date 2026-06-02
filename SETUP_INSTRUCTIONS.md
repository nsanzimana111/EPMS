# EPMS - Setup Instructions

## Quick Start Guide

### Step 1: Database Setup

1. Open MySQL command line or MySQL Workbench
2. Run the database setup script:
```bash
mysql -u root -p < db.sql
```
3. Verify the database was created:
```bash
mysql -u root -p -e "USE EPMS; SHOW TABLES;"
```

### Step 2: Backend Setup

1. Navigate to backend directory:
```bash
cd backend-project
```

2. Install dependencies:
```bash
npm install
```

3. Configure `.env` file with your database credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=EPMS
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
```

You should see: `Server is running on port 5000`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to frontend directory:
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

The application will open at `http://localhost:3000`

## Accessing the Application

### Login Page
- URL: `http://localhost:3000`
- Demo Username: `admin`
- Demo Password: `admin123`

### Main Pages After Login
- Dashboard: `http://localhost:3000/dashboard`
- Employees: `http://localhost:3000/employees`
- Departments: `http://localhost:3000/departments`
- Salaries: `http://localhost:3000/salaries`
- Reports: `http://localhost:3000/reports`

## Database Configuration Details

### Database Name
- **EPMS**

### Tables
1. **Department**
   - departmentCode (Primary Key)
   - departmentName

2. **Employee**
   - employeeNumber (Primary Key)
   - firstName
   - lastName
   - address
   - position
   - telephone
   - gender
   - hiredDate
   - departmentCode (Foreign Key)

3. **Salary**
   - salaryId (Primary Key, Auto-increment)
   - employeeNumber (Foreign Key)
   - grossSalary
   - totalDeduction
   - netSalary (Calculated)
   - monthOfPayment

## API Server Details

### Base URL
- `http://localhost:5000/api`

### Health Check
- Endpoint: `GET http://localhost:5000/api/health`
- Returns server status and timestamp

## Troubleshooting

### Issue: "Cannot connect to database"
**Solution:**
1. Verify MySQL is running
2. Check database credentials in `.env`
3. Ensure EPMS database exists
4. Run: `mysql -u root -p < db.sql`

### Issue: "Port 5000 already in use"
**Solution:**
1. Change PORT in `.env` to another port (e.g., 5001)
2. Or kill the process using port 5000:
   - Linux/Mac: `lsof -ti:5000 | xargs kill -9`
   - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`

### Issue: "Port 3000 already in use"
**Solution:**
1. Change port in `vite.config.js` to another port (e.g., 3001)
2. Or kill the process using port 3000:
   - Linux/Mac: `lsof -ti:3000 | xargs kill -9`
   - Windows: `netstat -ano | findstr :3000` then `taskkill /PID <PID> /F`

### Issue: "CORS error when accessing API"
**Solution:**
1. Verify backend is running on port 5000
2. Check CORS configuration in `server.js`
3. Ensure frontend URL is allowed in CORS settings

### Issue: "Login not working"
**Solution:**
1. Verify backend is running
2. Check browser console for error messages
3. Try demo credentials: admin/admin123
4. Clear localStorage: `localStorage.clear()` in console

## File Structure Explanation

### Backend Files
- **server.js**: Main server file - starts Express app and configures routes
- **db.js**: Database connection pool configuration
- **routes/auth.js**: Authentication endpoints (login/register)
- **routes/department.js**: Department CRUD operations
- **routes/employee.js**: Employee CRUD operations
- **routes/salary.js**: Salary CRUD operations
- **routes/reports.js**: Report generation endpoints
- **.env**: Environment variables (database credentials, port)

### Frontend Files
- **src/App.jsx**: Main app component with routing
- **src/main.jsx**: React entry point
- **src/api.js**: Axios configuration and API calls
- **src/pages/Login.jsx**: Login/Register page
- **src/pages/Dashboard.jsx**: Dashboard with statistics
- **src/pages/Employees.jsx**: Employee management page
- **src/pages/Departments.jsx**: Department management page
- **src/pages/Salaries.jsx**: Salary management page
- **src/pages/Reports.jsx**: Reports generation page
- **src/components/Navbar.jsx**: Navigation component
- **src/index.css**: Global styles with Tailwind
- **vite.config.js**: Vite build configuration
- **tailwind.config.js**: Tailwind CSS configuration

## Testing the Application

### Test Data Entry
1. Create a department (e.g., "IT", "DEPT001")
2. Create an employee (assign to the department)
3. Create a salary record for the employee
4. Generate reports to verify data

### Test Reports
1. Navigate to Reports page
2. Try each report type:
   - Daily: Select today's date
   - Weekly: Select date range
   - Monthly: Select month and year
   - Employee: Enter employee number
   - Department: Enter department code

## Performance Tips

1. **Database Optimization**
   - Indexes are automatically created on primary keys
   - Foreign keys are properly configured

2. **Frontend Optimization**
   - React components are optimized with hooks
   - Axios requests are cached where possible

3. **API Optimization**
   - Connection pooling is enabled
   - Queries use proper joins to reduce database calls

## Next Steps

1. Customize the application as needed
2. Add more validation rules
3. Implement additional features
4. Deploy to production environment
5. Set up automated backups

## Support Resources

- Check browser console for JavaScript errors
- Check backend terminal for server errors
- Review MySQL error logs for database issues
- Refer to README.md for detailed documentation

---

**Happy using EPMS!** 🎉
