# API Documentation

## Authentication

### Register User

POST /api/auth/register

Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "role": "Employee"
}
```

---

### Login

POST /api/auth/login

Request Body

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Response

```json
{
  "token": "JWT_TOKEN"
}
```

---

# Employee APIs

## Get Employees

GET /api/employees

Authorization Required

---

## Get Employee By ID

GET /api/employees/:id

Authorization Required

---

## Create Employee

POST /api/employees

Authorization Required

---

## Update Employee

PUT /api/employees/:id

Authorization Required

---

## Delete Employee

DELETE /api/employees/:id

Authorization Required

---

## Search Employees

GET /api/employees?search=value

---

## Assign Reporting Manager

PATCH /api/employees/:id/manager

Request Body

```json
{
  "managerId": "employeeId"
}
```

---

## Dashboard

GET /api/employees/dashboard/stats

---

## Organization Tree

GET /api/employees/organization/tree
