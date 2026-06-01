# REST API Specification & Endpoint Contracts - منصتي 2

All endpoints utilize standard RESTful conventions, exposing JSON payloads under the global routing prefix `/api/v1`.

---

## 🛑 Global Error Response Model

To facilitate quick client-side error parsing (in Flutter), all exceptions are intercepted and formatted into a unified JSON structure:

```json
{
  "statusCode": 400,
  "timestamp": "2026-06-01T16:30:00.000Z",
  "path": "/api/v1/auth/login",
  "message": [
    "email must be a valid email address",
    "password must be longer than or equal to 8 characters"
  ],
  "error": "Bad Request"
}
```

---

## 🔑 Authentication Endpoints

### 1. Register User
* **Endpoint**: `POST /api/v1/auth/register`
* **Access**: Public
* **Request Model**:
  ```typescript
  interface RegisterDto {
    email: string;
    role: 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';
    fullNameAr: string;
    phone: string;
    // Parent-specific parameter
    nationalId?: string;
    // Student-specific parameters
    dob?: string; // ISO date format
    gradeId?: string;
    classId?: string;
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "message": "User registered successfully",
    "userId": "d3b07384-d113-4e32-a5d6-848e6587c677"
  }
  ```

### 2. Login User
* **Endpoint**: `POST /api/v1/auth/login`
* **Access**: Public
* **Request Model**:
  ```json
  {
    "email": "student@manassety.com",
    "password": "SecurePassword2026!"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkM2IwNzM4NC1kMTEzLTRlMzItYTVkNi04NDhlNjU4N2M2Nzc...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkM2IwNzM4NC1kMTEzLTRlMzItYTVkNi04NDhlNjU4N2M2Nzc...",
    "user": {
      "id": "d3b07384-d113-4e32-a5d6-848e6587c677",
      "email": "student@manassety.com",
      "role": "STUDENT"
    }
  }
  ```

### 3. Refresh Access Token (Rotation)
* **Endpoint**: `POST /api/v1/auth/refresh`
* **Access**: Public (requires refresh token)
* **Request Model**:
  ```json
  {
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new_token...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new_refresh_token..."
  }
  ```

---

## 🏫 Academic Endpoints

### 4. Get Stages & Grades (Static Data Cache)
* **Endpoint**: `GET /api/v1/academic/stages`
* **Access**: Authenticated (Admin, Teacher, Student, Parent)
* **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "1a2b3c4d-...",
      "name": "المرحلة الابتدائية",
      "grades": [
        {
          "id": "2b3c4d5e-...",
          "name": "الصف الأول الابتدائي"
        },
        {
          "id": "3c4d5e6f-...",
          "name": "الصف السادس الابتدائي"
        }
      ]
    }
  ]
  ```

### 5. Get Subjects by Grade ID
* **Endpoint**: `GET /api/v1/academic/subjects/:gradeId`
* **Access**: Authenticated
* **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "sub-uuid-...",
      "name": "اللغة العربية",
      "gradeId": "grade-uuid-..."
    }
  ]
  ```
