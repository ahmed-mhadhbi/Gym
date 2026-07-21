# GymPro Management Platform

A full-stack Gym Management web application with a modern SaaS dashboard UI, role-based access, analytics, and scalable architecture.

## Tech Stack

- Frontend: React (Vite), TypeScript, TailwindCSS, React Router, React Query, Recharts, Framer Motion
- Backend: Node.js, Express.js, TypeScript, JWT Auth, Zod validation, Prisma ORM
- Database: PostgreSQL
- Tooling: Docker, dotenv, bcrypt

## Quick Start (Local)

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend will run on `http://localhost:5173` and the API on `http://localhost:5000`.

For a UI-only preview when PostgreSQL is unavailable, set
`VITE_ENABLE_DEMO_FALLBACK=true`. The demo deployment enables this fallback so
the three public demo accounts remain available while the API is sleeping or
offline. Non-demo accounts always authenticate against the real API.

## Docker (Optional)

```bash
docker compose up --build
```

After the containers are up, run migrations and seed data inside the backend container:

```bash
docker compose exec backend npx prisma migrate deploy
docker compose exec backend npm run seed
```

Frontend will be available at `http://localhost:8080`.

## Demo Deployment

This repo is configured for a simple owner demo deployment:

- Backend API and PostgreSQL on Render using `render.yaml`
- Frontend on Vercel from the `frontend` directory

### Render

1. Create a Render Blueprint from this GitHub repository.
2. Render will create:
   - `gym-smart-api`
   - `gym-smart-db`
3. After the first deploy, open the Render shell for `gym-smart-api` and seed demo accounts:

```bash
npm run seed
```

The API health check is:

```text
https://gym-smart-api.onrender.com/health
```

If Render gives the API a different URL, use that URL in Vercel.

### Vercel

1. Import this GitHub repository in Vercel.
2. Set the project root directory to `frontend`.
3. Set this environment variable:

```text
VITE_API_URL=https://gym-smart-api.onrender.com/api
```

4. Deploy.

For mobile demos, open the Vercel production URL on the phone. Use the seed accounts below.

## Default Seed Accounts

- Admin: `admin@gympro.com` / `Password123!`
- Trainer: `trainer@gympro.com` / `Password123!`
- Client: `client@gympro.com` / `Password123!`

## Features

- Role-based dashboards (Admin, Trainer, Client)
- Memberships, plans, payments, classes, bookings, workouts, attendance
- Analytics dashboard with charts
- QR code check-in
- CSV export for payments and members
- File uploads for profile pictures
- Notifications for expiring memberships and upcoming classes

## API Overview

Base URL: `/api`

- Auth: `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/change-password`
- Users: `GET /users`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id`, `POST /users/:id/avatar`
- Members: `GET /members`, `GET /members/:id`, `GET /members/user/:userId`, `POST /members`, `PATCH /members/:id`, `DELETE /members/:id`, `GET /members/:id/qr`, `GET /members/export`
- Plans: `GET /plans`, `POST /plans`, `PATCH /plans/:id`, `DELETE /plans/:id`
- Payments: `GET /payments`, `POST /payments`, `PATCH /payments/:id`, `DELETE /payments/:id`, `GET /payments/export`
- Classes: `GET /classes`, `GET /classes/:id`, `POST /classes`, `PATCH /classes/:id`, `DELETE /classes/:id`
- Bookings: `GET /bookings`, `POST /bookings`, `DELETE /bookings/:id`
- Workouts: `GET /workouts`, `GET /workouts/:id`, `POST /workouts`, `PATCH /workouts/:id`, `DELETE /workouts/:id`
- Attendance: `GET /attendance`, `POST /attendance`, `POST /attendance/qr`, `DELETE /attendance/:id`
- Dashboard: `GET /dashboard/admin`
- Notifications: `GET /notifications/admin`, `GET /notifications/client/:memberId`

## Notes

- Update `backend/.env` and `frontend/.env` with your real configuration.
- The owner dashboard can show clearly labeled fallback metrics if a live data request fails.
- Public registration always creates a client account. Trainer and admin roles must be assigned by an administrator.

---

Built for extensibility and production-scale growth.
