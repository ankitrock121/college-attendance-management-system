# Project Proposal — College Management System (MERN)

## Overview

This document proposes objectives, scope, architecture, and an execution plan for the College Management System repository in this workspace. The project is a MERN-stack application that centralizes administrative, faculty, and student workflows (profile management, study material uploads, timetables, notices, marks, and related CRUD operations).

This proposal does not change any existing project files; it only documents a recommended plan for development, improvements, and deployment.

## Objectives

- Deliver a robust, maintainable MERN application that supports Admin, Faculty, and Student roles.
- Ensure secure authentication and authorization (JWT + role-based access control).
- Support file uploads for materials and timetables and provide efficient access controls.
- Provide clear developer documentation, automated startup scripts (Docker), and CI-ready configuration for continuous integration and deployment.

## Scope

Included:
- Backend: Node.js + Express API, Mongoose schemas, JWT auth, input validation, file upload middleware.
- Frontend: React components with routing, state management (Redux), forms and client-side validation, responsive UI.
- Data: MongoDB database with migration/seed scripts for initial admin account.
- DevOps: Docker configuration for local development, recommended CI pipeline, and deployment guidance.

Out of scope for now (can be phased):
- Full-featured analytics/dashboarding beyond basic reports.
- Multi-tenant support.
- Migration scripts from other SQL stores (unless requested).

## Assumptions

- Existing repository is the primary codebase and will remain intact.
- Development environment uses Node.js and a running MongoDB instance (local or containerized).
- Admin seeder exists to create the default admin account (see README: admin@gmail.com).
- The team prefers Docker-based development and deployment (optional).

## Stakeholders

- Project Owner: College / Admin team
- Users: Admins, Faculty, Students
- Developers: Repo maintainers and contributors

## Functional Requirements (high level)

1. Authentication & Authorization
   - Login, logout, JWT issuance, token refresh option (if needed)
   - Role-based access control for admin, faculty, and student endpoints

2. User Management
   - CRUD for faculty and student profiles
   - Profile update, password reset

3. Academic Data
   - Branches, Subjects, Timetables
   - Upload and manage study materials (notes, assignments) and timetables

4. Notices & Announcements
   - Create, edit, publish notices to targeted audiences

5. Marks & Exams
   - Exam scheduling, marks entry by faculty, and student view

6. Media Serving
   - Securely serve uploaded media via `/media` static route

## Non-functional Requirements

- Security: Hash passwords (bcrypt), validate inputs, protect file uploads, use HTTPS in production.
- Performance: Reasonable response times for common API endpoints; pagination for lists.
- Reliability: Retry logic for DB connections; graceful error handling.
- Observability: Structured logs, health-check endpoint, metrics placeholder.

## Architecture (high level)

- Frontend: React (create-react-app) + Redux. Routes for Admin/Faculty/Student dashboards.
- Backend: Express.js application exposing RESTful endpoints under `/api/*`.
- Database: MongoDB (Mongoose ORM). Connection string kept in `.env` as `MONGO_URI`.
- File storage: Local `/media` folder for development; recommend cloud storage (S3) for production.
- Auth: JWT tokens issued by backend and stored client-side (secure cookies or localStorage depending on threat model).

## Data model (summary)

- Users collection (with role enum: admin|faculty|student)
- Branches, Subjects, Timetables collections
- Materials collection referencing subjects and uploader
- Notices collection with target audience fields
- Exams and Marks collections linking to student and subject

(Exact schema definitions remain in `/Backend/models`.)

## Security & Compliance

- Store secrets in environment variables; do not commit `.env` to source control.
- Use HTTPS in production; enable CORS only for the frontend host(s).
- Rate-limit or otherwise protect authentication endpoints.

## Development & Deployment Plan

Phase 1 — Audit and Hardening (1 week)
- Audit existing code for security best practices and missing validations.
- Add DB connection retry & improved logging.
- Add environment docs and `.env.example`.

Phase 2 — Testing & CI (1 week)
- Add unit tests for core APIs (authentication, user CRUD).
- Add a minimal GitHub Actions workflow to run tests and lint.

Phase 3 — Containerization & Local Dev DX (1 week)
- Add Dockerfile(s) for backend and frontend + `docker-compose.yml` to run MongoDB and the app locally.
- Provide a `Makefile` or npm scripts to simplify common workflows.

Phase 4 — Optional Production Setup (1 week)
- Add deployment instructions for a chosen host (Docker images to a registry + deployment to VPS, Kubernetes, or a managed service).

Total estimated time: 3–4 weeks for the core improvements and delivery (can be shortened with more contributors).

## Testing Strategy

- Unit tests for models and controllers using Jest (backend) and React Testing Library (frontend).
- Integration test(s) for critical API flows (auth, file upload, CRUD).
- Manual QA checklist for role-based access and file handling.

## Deliverables

- `PROJECT_PROPOSAL.md` (this file)
- `.env.example` documenting required environment variables
- Dockerfiles and `docker-compose.yml` for local dev
- Basic CI workflow for running tests and lint
- Seed script (already present) and migration notes (if needed)
- Updated README with explicit setup and troubleshooting steps (optional)

## Risks & Mitigations

- Risk: MongoDB connection failures on developer machines.
  - Mitigation: Provide `docker-compose` with MongoDB; add retry logic and detailed logging.
- Risk: File storage limits when using local disk.
  - Mitigation: Recommend and optionally implement S3-compatible storage for production.
- Risk: Auth token theft if stored insecurely on frontend.
  - Mitigation: Use secure cookies (HTTPOnly, Secure) when hosting under HTTPS; limit token lifetime.

## Next Steps (recommended immediate actions)

1. Add an `.env.example` file to document `MONGO_URI`, `JWT_SECRET`, `FRONTEND_API_LINK`, etc.
2. Add a `docker-compose.yml` to allow starting MongoDB + backend quickly for developers.
3. Add DB connection retry logic and slightly more verbose connection error logging so contributors get clearer troubleshooting steps.
4. Optionally add a short `CONTRIBUTING.md` and simple CI to run lint/tests on PRs.

---

If you want, I can now:
- Create the `.env.example` and a `docker-compose.yml` in this repo (no changes to existing app code unless you request). — say "create env + compose".
- Or implement DB connection retry and improved logging in `Backend/Database/db.js` and run a quick local start to validate (say "apply db fix").

Which of the follow-up actions would you like me to do next?