# RFID Animal Management — Frontend UI (React + TypeScript)

This is a **UI-only** scaffold matching the case study: Dashboard, Animal profiles, Health, Feeding, Donors, Reports, Alerts, Users, Scans, and Settings. It uses Tailwind classes, Zustand for in-memory state, and Recharts for charts.

## Quick Start
```bash
pnpm i   # or npm i / yarn
pnpm dev # or npm run dev
```

> The dataset is mocked in `src/store/mockData.ts`. Replace with your API calls later.

## Tech
- React + Vite + TypeScript
- TailwindCSS (utility classes already in use)
- Zustand (simple state)
- Recharts (charts)
- React Router v6

## Pages
- `/dashboard` — KPIs, breed distribution, feeding chart, recent alerts
- `/animals` — list with link to detail page
- `/animals/:id` — profile, vaccinations, movements
- `/health` — vaccination due list
- `/feeding` — feeding logs
- `/donors` — sponsors overview
- `/reports` — example analytics (by breed)
- `/alerts` — system alerts
- `/users` — user roles table
- `/scans` — RFID scan logs
- `/settings` — basic form (non-functional)

## Tailwind Setup
Run once after installing deps:
```bash
npx tailwindcss init -p
# (already included, paths are configured)
```
Ensure you import `src/styles.css` (already in `main.tsx`).

## Folder Structure
```
src/
  components/   # layout, reusable UI
  pages/        # route pages
  store/        # Zustand + mock data
  types.ts      # shared types
```

## Notes
- This is UI-only. Replace mock store with API integration later.
- Dark mode toggle is included (Topbar button).
```