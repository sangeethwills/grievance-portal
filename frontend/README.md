# Public Grievance Portal — Frontend

React + TypeScript single-page app for the Citizen Voice Escalate grievance
portal. Citizens can file complaints, track their status, and officers
(councillor, MLA, chief officer, IAS officer, state commissioner, CM cell,
admin) can escalate or resolve them. All data is served by the Java Spring
Boot backend in `../backend`.

## Tech stack

- Vite + React 18 + TypeScript
- Tailwind CSS + shadcn/ui (Radix UI primitives)
- React Router
- TanStack React Query
- React Hook Form + Zod
- Axios (talks to the Spring Boot REST API)

## Getting started

```sh
npm install
cp .env.example .env      # points VITE_API_URL at the backend
npm run dev
```

The app runs at `http://localhost:5173` by default and expects the backend
API at `http://localhost:8080/api` unless `VITE_API_URL` says otherwise
(see `.env.example`). Start the backend first (see `../backend/README.md`).

If the backend isn't reachable yet, the app still loads with sample data
so the UI can be reviewed on its own.

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build to `dist/`
- `npm run preview` – preview the production build
- `npm run lint` – ESLint
- `npm run test` – Vitest
