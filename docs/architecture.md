# System Architecture & Technical Design - منصتي 2 (Manassety 2)

This document details the high-level architecture, module breakdowns, and structural designs for **منصتي 2**.

---

## 🏛️ High-Level System Architecture

The platform follows a decoupled, **Client-Server Architecture** optimized for maximum availability, scalability, and ease of deployment.

```text
+-------------------------------------------------------------+
|                     PRESENTATION CLIENTS                    |
|                                                             |
|   +-----------------------+     +-----------------------+   |
|   |  Flutter Mobile App   |     |   Flutter Web App     |   |
|   |   (iOS & Android)     |     |   (Parent/Teacher/Admin)  |
|   +-----------------------+     +-----------------------+   |
+------------------------------+------------------------------+
                               | HTTPS / WSS
                               v
+-------------------------------------------------------------+
|                     APPLICATION GATEWAY                     |
|                                                             |
|                    Nginx (Reverse Proxy)                    |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                       BACKEND SERVICES                      |
|                                                             |
|                     NestJS Core API Engine                  |
+-------------+----------------+----------------+-------------+
              |                |                |
              v                v                v
       +--------------+ +--------------+ +--------------+
       |  PostgreSQL  | |    Redis     | |  MinIO / S3  |
       |  Relational  | |  Distributed | | Object Store |
       |  (Prisma)    | |  Cache layer | | (Static Files)|
       +--------------+ +--------------+ +--------------+
```

---

## 📱 Frontend Architecture (Flutter Clean Architecture)

The Flutter mobile and web client strictly implements **Clean Architecture** combined with **Bloc** for robust state management. This ensures total decoupling of business rules from UI libraries and visual elements.

```text
+-------------------------------------------------------------+
|                     PRESENTATION LAYER                      |
|                                                             |
|   +-------------------+    State     +------------------+   |
|   |  Widgets / Pages  | <---------- |  Bloc / Cubits   |   |
|   |  (Cairo Font UI)  | ----------> |  (State Control) |   |
|   +-------------------+    Event     +------------------+   |
+------------------------------+------------------------------+
                               | Calls (Depends on Domain)
                               v
+-------------------------------------------------------------+
|                        DOMAIN LAYER                         |
|                                                             |
|   +-----------------------------------------------------+   |
|   |                     Use Cases                       |   |
|   |   (Encapsulates specific business rules, e.g.,      |   |
|   |    "AuthenticateStudent", "GetGradesReport")        |   |
|   +-----------------------------------------------------+   |
|                              |                              |
|   +-----------------------------------------------------+   |
|   |                     Entities                        |   |
|   |   (Core data structures / models without detail)    |   |
|   +-----------------------------------------------------+   |
|                              |                              |
|   +-----------------------------------------------------+   |
|   |               Repository Interfaces                 |   |
|   |   (Abstract contracts mapping data fetch methods)   |   |
|   +-----------------------------------------------------+   |
+------------------------------+------------------------------+
                               | Implements (Depends on Data)
                               v
+-------------------------------------------------------------+
|                         DATA LAYER                          |
|                                                             |
|   +-----------------------------------------------------+   |
|   |               Repository Implementations            |   |
|   |   (Coordinates local & remote calls dynamically)    |   |
|   +-----------------------------------------------------+   |
|                              |                              |
|   +--------------------------+--------------------------+   |
|   |                                                     |   |
|   v                                                     v   |
| +-------------------------+                           +---+ |
| |   Remote Data Source    |                           |Loc| |
| |   (Dio / Retrofit APIs) |                           | DB| |
| +-------------------------+                           +---+ |
+-------------------------------------------------------------+
```

---

## ⚙️ Backend Architecture (NestJS Modular Design)

The backend microservice is designed around modular, **Domain-Driven Vertical Slices**. Each business domain (e.g. Authentication, Academic Years, Student Records) is contained within an independent NestJS Module.

### Component Life-Cycle:
1. **Request Ingestion**: Incoming requests hit the controller after resolving the global **Exception Filters** and **Validation Pipes**.
2. **Security Checks**: **JWT Guards** parse authentication headers, and role-binding annotations are resolved via **RBAC Guards**.
3. **Business Processing**: The corresponding **Service** executes the required calculations, coordinating with **Redis** for quick caching lookups.
4. **Data Interaction**: Transactions are securely executed against the **PostgreSQL** cluster using safe **Prisma Client** integrations.
5. **Response Serializer**: Interceptors automatically format results, preparing standardized JSON outputs for the Flutter client.
