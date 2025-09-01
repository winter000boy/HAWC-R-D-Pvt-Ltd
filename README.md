# Teacher Management System

A full-stack application built with Spring Boot and React that manages teacher information with JWT authentication.

## Project Structure

```
.
├── backend/         # Spring Boot application
├── frontend/        # React application
└── database/        # Database scripts
```

## Prerequisites

- Java 17
- Node.js 14+ and npm
- MySQL

## Getting Started

### Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE teacher_management;
```

2. Run the SQL script in `database/db.sql` to create the required tables.

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Update the database configuration in `src/main/resources/application.yml` if needed.

3. Build and run the application:
```bash
./mvnw spring-boot:run
```

The backend server will start on http://localhost:8080

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend application will start on http://localhost:5173

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login and get JWT token

### Teachers
- GET /api/teachers - Get all teachers with user details

## Features

- JWT-based authentication
- User registration and login
- Teacher management
- Responsive UI with Tailwind CSS
