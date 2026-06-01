# Security Design & Compliance Document - منصتي 2

This document details the security layers, authorization schemes, and threat mitigation models engineered into **منصتي 2**.

---

## 🔐 Authentication & Token Rotation

The platform employs a stateless **JWT (JSON Web Token)** architecture with automatic **Refresh Token Rotation (RTR)** to prevent session high-jacking.

- **Access Token**: Short-lived (15 minutes). Exposes user identity and role. Must be passed in HTTP `Authorization: Bearer <token>` headers.
- **Refresh Token**: Long-lived (7 days). Stored in the database and linked to the user. Every time a refresh is requested, the previous refresh token is **revoked** and a new pair (Access + Refresh) is issued. If a revoked refresh token is presented, the system flags a breach and revokes all sessions for that user immediately (detection of reuse).

---

## 🎭 Role-Permissions Matrix (RBAC)

Authorization is managed via **Role-Based Access Control (RBAC)** applied at the controller layer via NestJS decorators.

| Module / Action | Admin | Teacher | Student | Parent |
| :--- | :---: | :---: | :---: | :---: |
| **Manage Users (Create/Delete profiles)** | ✅ | ❌ | ❌ | ❌ |
| **Configure Stages & Academic Structure** | ✅ | ❌ | ❌ | ❌ |
| **Create Courses & Lessons** | ✅ | ✅ | ❌ | ❌ |
| **View Courses & Materials** | ✅ | ✅ | ✅ | ✅ (Linked children) |
| **Publish Assignments & Exams** | ❌ | ✅ | ❌ | ❌ |
| **Submit Assignments** | ❌ | ❌ | ✅ | ❌ |
| **Grade Submissions & Post Marks** | ❌ | ✅ | ❌ | ❌ |
| **View Grades & Reports** | ✅ (All) | ✅ (Classes) | ✅ (Personal) | ✅ (Linked children) |
| **View Audit Logs & Systems Health** | ✅ | ❌ | ❌ | ❌ |

---

## 🗄️ Security Logging & Auditing

The `AuditLog` table records all high-impact actions to ensure strict accountability:
1. **Scope of Logging**: Authentication attempts (success/failures), profile alterations, grade modifications, exam publications, and S3 file configurations.
2. **Recorded Parameters**: Executing User UUID, Action, IP address, Timestamp, and previous/new value differences (in JSON details).

---

## 🚦 Rate Limiting & Denial of Service (DoS)

To prevent brute force and resource exhaustion attacks:
- **NestJS Throttler**: Integrates with Redis to maintain IP limit states.
- **Global Limits**: maximum 100 requests per minute from a single IP.
- **Authentication Routes**: Strict limit of 5 requests per minute per IP for `/auth/login` and `/auth/register`.

---

## 📁 S3 File Validation Guidelines

When files (e.g. assignment submissions, lessons documents) are uploaded to our MinIO/S3 buckets, they bypass direct public exposure and are validated on the backend:
1. **Size Constraints**: PDF and document uploads are capped at 10MB; images are capped at 5MB.
2. **MIME-Type Whitelisting**: Strict checks matching extension and magic numbers. Allowed types: `application/pdf`, `image/jpeg`, `image/png`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document` (DOCX).

---

## 🛡️ OWASP Top 10 Mitigations (2021)

1. **A01:2021-Broken Access Control**: Guarded by a strict NestJS `RolesGuard`. Database checks verify that parents can only request scores corresponding to their linked `StudentProfile` identifiers.
2. **A02:2021-Cryptographic Failures**: All data in transit uses TLS 1.3 (HTTPS). All passwords are encrypted using Bcrypt (with 12 salt rounds).
3. **A03:2021-Injection**: Prisma ORM executes strictly parameterized queries, eliminating SQL injection vectors.
4. **A04:2021-Insecure Design**: Architecture utilizes standard Clean Architecture rules separating data flow layers.
5. **A05:2021-Security Misconfiguration**: Production servers run with headers configured via `helmet` to mitigate clickjacking and mime sniffing.
6. **A06:2021-Vulnerable and Outdated Components**: Dependabot watches and flags outdated node or flutter packages.
7. **A07:2021-Identification and Authentication Failures**: Revocation logic built around JWT rotations.
8. **A08:2021-Software and Data Integrity Failures**: CI/CD pipelines validate scripts against lint limits on pull requests.
9. **A09:2021-Security Logging and Monitoring Failures**: Fully active audit tables.
10. **A10:2021-Server-Side Request Forgery (SSRF)**: Any request from backend to external resources (e.g. FCM) must match static, whitelisted domains.
