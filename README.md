# Employee Management System (EMS)

A full-stack Employee Management System built using the MERN stack with TypeScript. The application provides secure authentication, role-based access control, employee management, reporting hierarchy, and dashboard analytics.

---

## Features

### Authentication

- JWT Authentication
- Secure Login
- Protected Routes
- Logout

### Role-Based Access Control

#### Super Admin

- Create Employees
- Edit Employees
- Delete Employees
- Assign Reporting Managers
- View Dashboard
- View Organization Tree

#### HR Manager

- Create Employees
- Edit Employees
- View Dashboard
- View Organization Tree
- Cannot Delete Employees
- Cannot Assign Reporting Managers
- Cannot Assign Super Admin Role

#### Employee

- View Dashboard
- View Organization Tree
- Edit Own Profile
- Cannot Create Employees
- Cannot Delete Employees
- Cannot Assign Managers

---

## Employee Management

- Add Employee
- Edit Employee
- Delete Employee
- Search Employees
- Department Management
- Employee Roles

---

## Organization Management

- Reporting Hierarchy
- Organization Tree View
- Assign Reporting Manager
- Circular Reporting Prevention

---

## Dashboard

- Total Employees
- Active Employees
- Inactive Employees
- Total Departments

---

## Tech Stack

### Frontend

- React
- TypeScript
- React Router DOM
- Redux Toolkit
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

## Project Structure

```
client/
server/
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Install Dependencies

Frontend

```bash
cd client
npm install
```

Backend

```bash
cd server
npm install
```

---

## Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## Run the Project

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

---

## Sample Login Credentials

### Super Admin

```
Email:superadmin@example.com
Password:123456
```

### HR Manager

```
Email:hr@example.com
Password:123456
```

### Employee

```
Email:employee@example.com
Password:123456
```

---

## Screenshots

### Login

![Login](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Employees

![Employees](screenshots/employees.png)

### Add Employees

![AddEmployees](screenshots/add-employee.png)

### Organization Tree

![Organization Tree](screenshots/organization-tree.png)

## Future Improvements

- Profile Image Upload
- Email Notifications
- Password Reset
- Attendance Module
- Leave Management
- Payroll Management

---

## Author

**Vikram Sabani**
