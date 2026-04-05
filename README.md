# Finance Data Processing and Access Control Backend

## Overview

This project is a backend application built to manage financial records like income and expenses. It includes authentication, role-based access control, and basic analytics features to help users track their financial data.

The backend is developed using Node.js, Express, and MongoDB. The goal of this project was to understand how real-world backend systems are structured and how secure APIs are built.

---

## GitHub Repository

https://github.com/udayteja8/Finance-Data-Processing-and-Access-Control-Backend

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (for authentication)
* bcrypt (for password hashing)

---

## Features

### User Authentication

* Users can register and login
* Passwords are hashed before storing
* JWT is used for authentication
* Protected routes using middleware

---

### Role-Based Access Control

The system supports three roles:

* **Admin** → can create, view, and delete records
* **Analyst** → can view records and analytics
* **Viewer** → can only view summary

---

### Financial Records

* Add income and expense records
* View records with pagination
* Search records by category or notes
* Soft delete (records are not permanently removed)

---

### Dashboard

* Total income, expense, and balance
* Category-wise totals
* Monthly trends

---

## API Endpoints

### User APIs

* POST `/api/users/register`
* POST `/api/users/login`

### Record APIs

* POST `/api/records` (Admin only)
* GET `/api/records?page=1&search=keyword`
* DELETE `/api/records/:id` (Admin only)

### Dashboard APIs

* GET `/api/dashboard`
* GET `/api/dashboard/categories`
* GET `/api/dashboard/trends`

---

## How to Run the Project

1. Clone the repository

```
git clone https://github.com/udayteja8/Finance-Data-Processing-and-Access-Control-Backend.git
cd Finance-Data-Processing-and-Access-Control-Backend
```

2. Install dependencies

```
npm install
```

3. Create a `.env` file and add:

```
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret
```

4. Start the server

```
npx nodemon server.js
```

---

## How to Test Using Postman

1. **Register a user**

POST `/api/users/register`

Example:

```
{
  "name": "Admin",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

---

2. **Login**

POST `/api/users/login`

You will get a token like:

```
{
  "token": "your_token_here"
}
```

---

3. **Use token in requests**

Add this header in Postman:

```
Authorization: Bearer your_token_here
```

---

4. **Test APIs**

* Create record → POST `/api/records`
* Get records → GET `/api/records?page=1`
* Search → GET `/api/records?search=salary`
* Delete → DELETE `/api/records/:id`
* Dashboard → GET `/api/dashboard`

---

## Live Demo

https://finance-data-processing-and-access-mj3e.onrender.com/
---

## Notes

* The project is backend-only (no frontend)
* All APIs were tested using Postman
* Soft delete is used instead of permanent deletion
* Rate limiting is added to prevent too many requests

---

## Future Improvements

* Add frontend (React dashboard)
* Add API documentation using Swagger
* Add unit testing
* Deploy full stack application

---

## Conclusion

This project helped me understand how backend systems work in real applications, especially authentication, authorization, and working with databases. It can be extended further into a full-stack application.
