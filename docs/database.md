# Database Architecture & Schema Design - منصتي 2 (Manassety 2)

This document provides a highly detailed view of the database design for **منصتي 2**. The platform utilizes **PostgreSQL** as the primary relational database system, managed via the **Prisma ORM**, and **Redis** as a distributed caching layer.

---

## 📊 Entity-Relationship Diagram (ERD)

Below is the complete relational architecture of the system modeled using standard Crow's Foot Mermaid syntax.

```mermaid
erDiagram
    %% Core Identity & Profiles
    USER {
        uuid id PK
        string email UK
        string password
        string role "ADMIN | TEACHER | STUDENT | PARENT"
        datetime created_at
        datetime updated_at
    }

    STUDENT_PROFILE {
        uuid id PK
        uuid user_id FK "1:1 USER"
        string full_name_ar
        string full_name_en
        string phone
        uuid grade_id FK
        uuid class_id FK
        datetime dob
    }

    TEACHER_PROFILE {
        uuid id PK
        uuid user_id FK "1:1 USER"
        string full_name_ar
        string full_name_en
        string phone
        string specialization
    }

    PARENT_PROFILE {
        uuid id PK
        uuid user_id FK "1:1 USER"
        string full_name_ar
        string phone
        string national_id
    }

    REFRESH_TOKEN {
        uuid id PK
        uuid user_id FK
        string token UK
        datetime expires_at
        boolean revoked
    }

    %% Relations (Link tables)
    PARENT_STUDENT {
        uuid id PK
        uuid parent_id FK
        uuid student_id FK
        string relationship_type
    }

    %% Academic Hierarchy
    ACADEMIC_YEAR {
        uuid id PK
        string name "e.g., 2026/2027"
        boolean is_active
    }

    ACADEMIC_STAGE {
        uuid id PK
        string name "PRIMARY | PREPARATORY | SECONDARY"
    }

    GRADE {
        uuid id PK
        string name "e.g., Grade 1"
        uuid stage_id FK
    }

    CLASS {
        uuid id PK
        string name "e.g., Class 1/A"
        uuid grade_id FK
    }

    SUBJECT {
        uuid id PK
        string name "e.g., Arabic"
        uuid grade_id FK
    }

    TEACHER_SUBJECT_CLASS {
        uuid id PK
        uuid teacher_id FK
        uuid subject_id FK
        uuid class_id FK
        uuid academic_year_id FK
    }

    %% Learning Management Modules
    COURSE {
        uuid id PK
        string title
        string description
        uuid subject_id FK
        uuid teacher_id FK
        datetime created_at
    }

    LESSON {
        uuid id PK
        string title
        string content_type "TEXT | VIDEO | DOCUMENT"
        string file_url
        uuid course_id FK
        integer order_index
    }

    ASSIGNMENT {
        uuid id PK
        string title
        string instructions
        datetime due_date
        uuid lesson_id FK
        uuid teacher_id FK
    }

    ASSIGNMENT_SUBMISSION {
        uuid id PK
        uuid assignment_id FK
        uuid student_id FK
        string file_url
        float grade
        string feedback
        datetime submitted_at
    }

    %% System Auditing
    AUDIT_LOG {
        uuid id PK
        uuid user_id FK
        string action "e.g., LOGIN | UPDATE_GRADE"
        string ip_address
        string details
        datetime created_at
    }

    %% Core Relational Bindings
    USER ||--o| STUDENT_PROFILE : "has profile"
    USER ||--o| TEACHER_PROFILE : "has profile"
    USER ||--o| PARENT_PROFILE : "has profile"
    USER ||--o[ REFRESH_TOKEN : "owns"
    USER ||--o[ AUDIT_LOG : "triggers"

    PARENT_PROFILE ||--o{ PARENT_STUDENT : "manages"
    STUDENT_PROFILE ||--o{ PARENT_STUDENT : "belongs_to"

    ACADEMIC_STAGE ||--o{ GRADE : "contains"
    GRADE ||--o{ CLASS : "contains"
    GRADE ||--o{ SUBJECT : "has"

    STUDENT_PROFILE ||--o| GRADE : "assigned_to"
    STUDENT_PROFILE ||--o| CLASS : "placed_in"

    TEACHER_PROFILE ||--o{ TEACHER_SUBJECT_CLASS : "teaches"
    SUBJECT ||--o{ TEACHER_SUBJECT_CLASS : "linked_in"
    CLASS ||--o{ TEACHER_SUBJECT_CLASS : "linked_in"
    ACADEMIC_YEAR ||--o{ TEACHER_SUBJECT_CLASS : "valid_for"

    SUBJECT ||--o{ COURSE : "organizes"
    TEACHER_PROFILE ||--o{ COURSE : "creates"
    COURSE ||--o{ LESSON : "contains"
    LESSON ||--o{ ASSIGNMENT : "includes"
    ASSIGNMENT ||--o{ ASSIGNMENT_SUBMISSION : "receives"
    STUDENT_PROFILE ||--o{ ASSIGNMENT_SUBMISSION : "submits"
```

---

## 🏛️ Database Tables & Schemas

### 1. `User` (Authentication & Base Identity)
Stores user credentials and broad role definitions.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default UUID | Unique user identifier |
| `email` | String | Unique Index, Not Null | Official login email |
| `password` | String | Not Null | Hashed password (Bcrypt) |
| `role` | Enum | Not Null | User role: `ADMIN`, `TEACHER`, `STUDENT`, `PARENT` |
| `created_at` | DateTime | Default `now()` | Date of registration |
| `updated_at` | DateTime | Auto-Update | Date of last modifications |

### 2. `StudentProfile` (Student Specific Attributes)
Contains details specific to students, linked to their current academic structure.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default UUID | Unique profile identifier |
| `user_id` | UUID | Unique Index, Foreign Key | One-to-one mapping to `User(id)` |
| `full_name_ar` | String | Not Null | Full Arabic name (Mandatory) |
| `full_name_en` | String | Nullable | Full English name |
| `phone` | String | Nullable | Contact number |
| `dob` | DateTime | Not Null | Date of Birth |
| `grade_id` | UUID | Foreign Key | Currently enrolled grade |
| `class_id` | UUID | Foreign Key | Currently assigned class room |

### 3. `TeacherProfile` (Teacher Specific Attributes)
Contains records pertaining to pedagogical staff.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default UUID | Unique profile identifier |
| `user_id` | UUID | Unique Index, Foreign Key | One-to-one mapping to `User(id)` |
| `full_name_ar` | String | Not Null | Full Arabic name |
| `full_name_en` | String | Nullable | Full English name |
| `phone` | String | Not Null | Personal mobile (for emergencies) |
| `specialization` | String | Not Null | Main teaching subject area |

### 4. `ParentProfile` (Parent Specific Attributes)
Coordinates parent linking with child students.

| Field | Type | Attributes | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | Primary Key, Default UUID | Unique profile identifier |
| `user_id` | UUID | Unique Index, Foreign Key | One-to-one mapping to `User(id)` |
| `full_name_ar` | String | Not Null | Parent Full Arabic Name |
| `phone` | String | Not Null | Verified mobile number |
| `national_id` | String | Unique Index, Not Null | Egyptian National ID (14 digits) |

---

## ⚡ Index & Performance Strategy

To easily sustain **10,000+ concurrent requests**, indexing is configured specifically on query bottlenecks:

1. **Foreign Key Indexes**: Every relation column (`grade_id`, `class_id`, `user_id`, `parent_id`, `student_id`) is indexed to boost join performance during analytics and report loading.
2. **Search Indexes**: Composite indexes on `StudentProfile(full_name_ar)` and `TeacherProfile(full_name_ar)` optimize search speeds in the admin panel.
3. **Compound Key Indexes**:
   - `ParentStudent(parent_id, student_id)` to speed up parental dashboard queries checking linked students.
   - `TeacherSubjectClass(teacher_id, subject_id, class_id)` to optimize course assignment and roster loading.

---

## 💾 Caching Strategy (Redis)

To offload complex SQL operations from PostgreSQL, the platform implements a dual-caching mechanism:

* **Session Cache**: JWT status and blacklists are cached in Redis under `auth:session:<userId>` keys with an expiration time matching access token expiries (15m).
* **Academic Cache**: Stages, Grades, and Subjects structures are highly static. They are cached in Redis under `academic:stages` and `academic:subjects:<gradeId>` for 24 hours to bypass DB checks entirely during user browsing.
* **Score Boards**: Student dashboards retrieve current marks and rank stats directly from Redis hashes (`student:stats:<studentId>`) populated asynchronously.
