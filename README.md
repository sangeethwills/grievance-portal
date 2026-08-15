# Citizen Voice Escalate — Public Grievance Portal

A full-stack grievance redressal system that lets citizens file civic
complaints (roads, water, sanitation, electricity, etc.) and tracks them
through an escalation chain — councillor → MLA → chief officer → IAS
officer → state commissioner → CM cell — until resolved, with an admin
dashboard to oversee everything and email notifications on every status
change.

Built as a personal full-stack project to practice the Java + Spring Boot
+ React stack end to end.

## Tech stack

**Frontend**
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- React Router, TanStack Query, React Hook Form + Zod
- Axios for API calls

**Backend**
- Java 17 + Spring Boot 3
- Spring Web (REST API), Spring Data JPA
- MySQL (H2 also supported for quick local demos, no install needed)
- Spring Mail for citizen status-update notifications

## Project structure

```
grievance-portal/
├── frontend/   React + TypeScript UI (see frontend/README.md)
└── backend/    Java Spring Boot REST API (see backend/README.md)
```

## Running it locally

1. **Backend** — see `backend/README.md`. Quick start with no DB install
   (only needs Java 17 — Maven is bundled via the wrapper):
   ```sh
   cd backend
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=dev        # macOS/Linux
   mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=dev"    # Windows
   ```
2. **Frontend**:
   ```sh
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```
3. Open the app at `http://localhost:5173` (frontend dev server) — it talks
   to the backend at `http://localhost:8080/api` by default.

## Features

- Role-based sign in (citizen, councillor, MLA, chief officer, IAS officer,
  state department commissioner, CM cell, admin)
- File a complaint with category, location, priority, and photo attachments
- Automatic estimated-resolution-time based on priority
- Timeline view of every status change on a complaint
- Officers escalate complaints up the chain; admins can force-escalate
- Email notification to the citizen on every status update
