# FashionTrend CRM — Fullstack Starter (React frontend + Node.js backend)

This archive contains a minimal, ready-to-run starter for a CRM admin:

- Frontend: Vite + React (port 3000) — simple admin UI for Dashboard, Products, Imports.
- Backend: Express (port 4000) — simple JSON-file-based APIs for products and CSV import.

## Quick start

### Backend
```
cd backend
npm install
npm run dev
```
Backend runs on http://localhost:4000

### Frontend
```
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:3000 and proxies `/api` to backend.

## Notes
- This is a starter scaffold. For production, replace file-based storage with Postgres/Supabase, add auth, validation, job queue, and harden security.
