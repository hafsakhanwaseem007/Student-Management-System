# Student Management System

A Full Stack Student Management System developed using **Laravel, React.js and MySQL**. This project allows users to manage student records, courses and course assignments through a REST API.

## Project Overview

The Student Management System is designed to manage student information and course records efficiently. The frontend is developed in React.js, while Laravel handles backend operations and database communication through REST APIs.

## Features

### Authentication
- User Login and Logout
- Token-based Authentication using Laravel Sanctum
- Protected Routes
- Automatic Authorization Token Handling

### Student Management
- Add New Students
- View Student Details
- Update Student Information
- Delete Student Records
- Search Students by Name or Email
- Pagination

### Course Management
- Add New Courses
- View All Courses
- Update Course Information
- Delete Courses

### Course Assignment
- Assign Courses to Students
- Assign Multiple Courses to Students
- Remove Assigned Courses
- View Student Course Details

### Dashboard
- Total Students
- Total Courses
- Total Course Assignments

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- React Router DOM

**Backend**
- PHP
- Laravel
- REST API
- Laravel Sanctum

**Database**
- MySQL

**Tools**
- Visual Studio Code
- XAMPP
- Postman
- Git & GitHub
- npm
- Composer

## Project Structure

```text
Student-Management-System/
│
├── student-frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Course.jsx
│   │   └── Login.jsx
│   ├── package.json
│   └── README.md
│
└── student-backend/
    ├── app/
    ├── bootstrap/
    ├── config/
    ├── database/
    ├── routes/
    ├── public/
    └── composer.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

Navigate to the Laravel backend folder:

```bash
cd student-backend
```

Install dependencies:

```bash
composer install
```

Create environment file:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Configure your MySQL database credentials in the `.env` file.

Run migrations:

```bash
php artisan migrate
```

Start Laravel server:

```bash
php artisan serve
```

### 3. Frontend Setup

Open another terminal:

```bash
cd student-frontend
```

Install dependencies:

```bash
npm install
```

Start React development server:

```bash
npm run dev
```

## API Configuration

Configure the Laravel API base URL in the Axios configuration file:

```javascript
const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
    }
});
```

## Application URLs

| Application | URL |
|---|---|
| React Frontend | http://localhost:5173 |
| Laravel Backend | http://127.0.0.1:8000 |

## Purpose of the Project

This project was developed as a practical learning experience to understand full-stack web development, REST API integration, authentication, database relationships and CRUD operations using Laravel and React.js.

## Author

**Hafsa Khan**

Full Stack Web Development Learner

**Technologies:** Laravel | React.js | PHP | MySQL

---

*Developed for learning and practicing Full Stack Web Development.*