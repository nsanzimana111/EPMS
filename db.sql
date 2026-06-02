-- Create the EPMS database
CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

-- Create Department table
CREATE TABLE IF NOT EXISTS Department (
    departmentCode VARCHAR(10) PRIMARY KEY,
    departmentName VARCHAR(100) NOT NULL
);

-- Create Employee table
CREATE TABLE IF NOT EXISTS Employee (
    employeeNumber VARCHAR(10) PRIMARY KEY,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    address VARCHAR(255),
    position VARCHAR(100),
    telephone VARCHAR(20),
    gender ENUM('Male', 'Female', 'Other'),
    hiredDate DATE,
    departmentCode VARCHAR(10),
    FOREIGN KEY (departmentCode) REFERENCES Department(departmentCode)
);

-- Create Salary table
CREATE TABLE IF NOT EXISTS Salary (
    salaryId INT AUTO_INCREMENT PRIMARY KEY,
    employeeNumber VARCHAR(10) NOT NULL,
    grossSalary DECIMAL(10, 2) NOT NULL,
    totalDeduction DECIMAL(10, 2) NOT NULL,
    netSalary DECIMAL(10, 2) AS (grossSalary - totalDeduction) STORED,
    monthOfPayment DATE NOT NULL,
    FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
);
