# EPMS API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### Login
**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response** (Success - 200):
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "username": "admin"
  }
}
```

**Response** (Error - 401):
```json
{
  "message": "Invalid credentials"
}
```

---

### Register
**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "username": "newuser",
  "password": "password123"
}
```

**Response** (Success - 200):
```json
{
  "success": true,
  "message": "User registered successfully"
}
```

**Response** (Error - 400):
```json
{
  "message": "User already exists"
}
```

---

## Department Endpoints

### Get All Departments
**Endpoint**: `GET /departments`

**Response** (200):
```json
[
  {
    "departmentCode": "DEPT001",
    "departmentName": "Human Resources"
  },
  {
    "departmentCode": "DEPT002",
    "departmentName": "Information Technology"
  }
]
```

---

### Get Department by Code
**Endpoint**: `GET /departments/:code`

**Example**: `GET /departments/DEPT001`

**Response** (200):
```json
{
  "departmentCode": "DEPT001",
  "departmentName": "Human Resources"
}
```

**Response** (404):
```json
{
  "message": "Department not found"
}
```

---

### Create Department
**Endpoint**: `POST /departments`

**Request Body**:
```json
{
  "departmentCode": "DEPT003",
  "departmentName": "Finance"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Department created successfully"
}
```

**Response** (400):
```json
{
  "message": "Department code and name are required"
}
```

---

### Update Department
**Endpoint**: `PUT /departments/:code`

**Example**: `PUT /departments/DEPT001`

**Request Body**:
```json
{
  "departmentName": "Human Resources & Recruitment"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Department updated successfully"
}
```

---

### Delete Department
**Endpoint**: `DELETE /departments/:code`

**Example**: `DELETE /departments/DEPT001`

**Response** (200):
```json
{
  "success": true,
  "message": "Department deleted successfully"
}
```

---

## Employee Endpoints

### Get All Employees
**Endpoint**: `GET /employees`

**Response** (200):
```json
[
  {
    "employeeNumber": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "position": "Manager",
    "telephone": "555-1234",
    "gender": "Male",
    "hiredDate": "2020-01-15",
    "departmentCode": "DEPT001",
    "departmentName": "Human Resources"
  }
]
```

---

### Get Employee by Number
**Endpoint**: `GET /employees/:number`

**Example**: `GET /employees/EMP001`

**Response** (200):
```json
{
  "employeeNumber": "EMP001",
  "firstName": "John",
  "lastName": "Doe",
  "address": "123 Main St",
  "position": "Manager",
  "telephone": "555-1234",
  "gender": "Male",
  "hiredDate": "2020-01-15",
  "departmentCode": "DEPT001",
  "departmentName": "Human Resources"
}
```

---

### Create Employee
**Endpoint**: `POST /employees`

**Request Body**:
```json
{
  "employeeNumber": "EMP002",
  "firstName": "Jane",
  "lastName": "Smith",
  "address": "456 Oak Ave",
  "position": "Developer",
  "telephone": "555-5678",
  "gender": "Female",
  "hiredDate": "2021-03-20",
  "departmentCode": "DEPT002"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Employee created successfully"
}
```

---

### Update Employee
**Endpoint**: `PUT /employees/:number`

**Example**: `PUT /employees/EMP001`

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "address": "789 Elm St",
  "position": "Senior Manager",
  "telephone": "555-9999",
  "gender": "Male",
  "hiredDate": "2020-01-15",
  "departmentCode": "DEPT001"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Employee updated successfully"
}
```

---

### Delete Employee
**Endpoint**: `DELETE /employees/:number`

**Example**: `DELETE /employees/EMP001`

**Response** (200):
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

## Salary Endpoints

### Get All Salaries
**Endpoint**: `GET /salaries`

**Response** (200):
```json
[
  {
    "salaryId": 1,
    "employeeNumber": "EMP001",
    "firstName": "John",
    "lastName": "Doe",
    "grossSalary": "5000.00",
    "totalDeduction": "500.00",
    "netSalary": "4500.00",
    "monthOfPayment": "2024-06-01"
  }
]
```

---

### Get Salary by ID
**Endpoint**: `GET /salaries/:id`

**Example**: `GET /salaries/1`

**Response** (200):
```json
{
  "salaryId": 1,
  "employeeNumber": "EMP001",
  "firstName": "John",
  "lastName": "Doe",
  "grossSalary": "5000.00",
  "totalDeduction": "500.00",
  "netSalary": "4500.00",
  "monthOfPayment": "2024-06-01"
}
```

---

### Create Salary Record
**Endpoint**: `POST /salaries`

**Request Body**:
```json
{
  "employeeNumber": "EMP001",
  "grossSalary": 5000.00,
  "totalDeduction": 500.00,
  "monthOfPayment": "2024-06-01"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Salary record created successfully"
}
```

---

### Update Salary Record
**Endpoint**: `PUT /salaries/:id`

**Example**: `PUT /salaries/1`

**Request Body**:
```json
{
  "employeeNumber": "EMP001",
  "grossSalary": 5500.00,
  "totalDeduction": 550.00,
  "monthOfPayment": "2024-06-01"
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Salary record updated successfully"
}
```

---

### Delete Salary Record
**Endpoint**: `DELETE /salaries/:id`

**Example**: `DELETE /salaries/1`

**Response** (200):
```json
{
  "success": true,
  "message": "Salary record deleted successfully"
}
```

---

## Report Endpoints

### Daily Report
**Endpoint**: `GET /reports/daily/:date`

**Example**: `GET /reports/daily/2024-06-01`

**Response** (200):
```json
{
  "date": "2024-06-01",
  "records": [
    {
      "salaryId": 1,
      "employeeNumber": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "position": "Manager",
      "departmentName": "Human Resources",
      "grossSalary": "5000.00",
      "totalDeduction": "500.00",
      "netSalary": "4500.00",
      "monthOfPayment": "2024-06-01"
    }
  ],
  "summary": {
    "totalGross": 5000.00,
    "totalDeduction": 500.00,
    "totalNet": 4500.00,
    "employeeCount": 1
  }
}
```

---

### Weekly Report
**Endpoint**: `GET /reports/weekly/:startDate/:endDate`

**Example**: `GET /reports/weekly/2024-06-01/2024-06-07`

**Response** (200):
```json
{
  "period": "2024-06-01 to 2024-06-07",
  "records": [...],
  "summary": {
    "totalGross": 15000.00,
    "totalDeduction": 1500.00,
    "totalNet": 13500.00,
    "employeeCount": 3
  }
}
```

---

### Monthly Report
**Endpoint**: `GET /reports/monthly/:year/:month`

**Example**: `GET /reports/monthly/2024/6`

**Response** (200):
```json
{
  "period": "2024-6",
  "records": [...],
  "summary": {
    "totalGross": 60000.00,
    "totalDeduction": 6000.00,
    "totalNet": 54000.00,
    "employeeCount": 12
  }
}
```

---

### Employee Report
**Endpoint**: `GET /reports/employee/:employeeNumber`

**Example**: `GET /reports/employee/EMP001`

**Response** (200):
```json
{
  "employee": "John Doe",
  "records": [
    {
      "salaryId": 1,
      "employeeNumber": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "position": "Manager",
      "departmentName": "Human Resources",
      "grossSalary": "5000.00",
      "totalDeduction": "500.00",
      "netSalary": "4500.00",
      "monthOfPayment": "2024-06-01"
    }
  ],
  "summary": {
    "totalGross": 30000.00,
    "totalDeduction": 3000.00,
    "totalNet": 27000.00,
    "recordCount": 6
  }
}
```

---

### Department Report
**Endpoint**: `GET /reports/department/:departmentCode`

**Example**: `GET /reports/department/DEPT001`

**Response** (200):
```json
{
  "department": "Human Resources",
  "records": [...],
  "summary": {
    "totalGross": 25000.00,
    "totalDeduction": 2500.00,
    "totalNet": 22500.00,
    "employeeCount": 5
  }
}
```

---

## Health Check

**Endpoint**: `GET /health`

**Response** (200):
```json
{
  "status": "Server is running",
  "timestamp": "2024-06-01T10:30:45.123Z"
}
```

---

## Error Handling

All errors follow this format:

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Common HTTP Status Codes
- **200**: Success
- **400**: Bad Request (validation error)
- **401**: Unauthorized (authentication failed)
- **404**: Not Found (resource doesn't exist)
- **500**: Internal Server Error

---

## Rate Limiting

No rate limiting is currently implemented. For production, consider implementing rate limiting middleware.

---

## Authentication

Currently, authentication is session-based using localStorage on the frontend. For production, consider implementing JWT tokens.

---

## CORS Configuration

CORS is enabled for all origins. For production, restrict to specific domains:

```javascript
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

---

## Pagination

Pagination is not currently implemented. All results are returned in full. For large datasets, consider implementing pagination.

---

## Filtering and Sorting

Advanced filtering and sorting are not currently implemented. Consider adding these features for production.

---

## Version

**API Version**: 1.0.0  
**Last Updated**: June 2024
