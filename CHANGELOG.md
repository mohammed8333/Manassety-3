# Changelog

All notable changes to this project will be documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0-draft] - 2026-06-01

### Added
- **Core Infrastructure**:
  - Initialized Git repository with branching policies (`develop`, `feature/*`, `hotfix/*`).
  - Added root `.gitignore` filtering Node.js, NestJS, and Dart/Flutter build and environment files.
  - Created standard `LICENSE` (MIT) and `CONTRIBUTING.md` laying down branching and Conventional Commit requirements.
  - Created root `.env.example` defining development environment structures.
  - Formulated root `docker-compose.yml` to orchestrate PostgreSQL and Redis servers.

- **Backend Architecture (NestJS & Prisma)**:
  - Setup NestJS app configuration structures (`package.json`, `tsconfig.json`, `nest-cli.json`).
  - Implemented multi-stage NestJS development `Dockerfile`.
  - Configured **Prisma** dependency framework and prepared schema structure.
  - Established clean folder structures for Core domain modules: `auth`, `users`, `academic`.

- **Database Design**:
  - Engineered `/docs/database.md` containing a full relational documentation and custom Mermaid ERD for the platform.
  - Structured production Prisma Schema `/backend/prisma/schema.prisma` with optimized database tables, relationships, indexes, and cascades.

- **Frontend Architecture (Flutter)**:
  - Formulated Flutter configuration `pubspec.yaml` integrating routing, state management, HTTP clients, and assets.
  - Established **Clean Architecture** folder schema (`core`, `data`, `domain`, `presentation`).
  - Added a matching dev `Dockerfile` for Flutter build execution.

- **CI/CD Integration**:
  - Configured `.github/workflows/ci.yml` providing build, lint, and mock database validation jobs for NestJS and Flutter on commit push.

- **Modular Software Design Documents (SDD)**:
  - Structured `/docs/architecture.md` detailing high-level and component patterns.
  - Written `/docs/api.md` specifying Authentication flows and REST endpoint structures.
  - Authored `/docs/security.md` analyzing JWT architecture, Refresh Tokens, RBAC matrix, and OWASP mitigation tactics.
