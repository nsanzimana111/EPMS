import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth endpoints
export const login = (username, password) => 
  api.post('/auth/login', { username, password });

export const register = (username, password) => 
  api.post('/auth/register', { username, password });

// Department endpoints
export const getDepartments = () => api.get('/departments');
export const getDepartmentByCode = (code) => api.get(`/departments/${code}`);
export const createDepartment = (data) => api.post('/departments', data);
export const updateDepartment = (code, data) => api.put(`/departments/${code}`, data);
export const deleteDepartment = (code) => api.delete(`/departments/${code}`);

// Employee endpoints
export const getEmployees = () => api.get('/employees');
export const getEmployeeByNumber = (number) => api.get(`/employees/${number}`);
export const createEmployee = (data) => api.post('/employees', data);
export const updateEmployee = (number, data) => api.put(`/employees/${number}`, data);
export const deleteEmployee = (number) => api.delete(`/employees/${number}`);

// Salary endpoints
export const getSalaries = () => api.get('/salaries');
export const getSalaryById = (id) => api.get(`/salaries/${id}`);
export const createSalary = (data) => api.post('/salaries', data);
export const updateSalary = (id, data) => api.put(`/salaries/${id}`, data);
export const deleteSalary = (id) => api.delete(`/salaries/${id}`);

// Report endpoints
export const getDailyReport = (date) => api.get(`/reports/daily/${date}`);
export const getWeeklyReport = (startDate, endDate) => 
  api.get(`/reports/weekly/${startDate}/${endDate}`);
export const getMonthlyReport = (year, month) => 
  api.get(`/reports/monthly/${year}/${month}`);
export const getEmployeeReport = (employeeNumber) => 
  api.get(`/reports/employee/${employeeNumber}`);
export const getDepartmentReport = (departmentCode) => 
  api.get(`/reports/department/${departmentCode}`);

export default api;
