# Movie Ticket Booking App

Monorepo with a React frontend and Node/Express backend for a movie ticket booking system.

## Tech Stack
- Frontend: React (Create React App), React Router, Redux/Thunk, Material UI, Axios
- Backend: Node.js, Express, Mongoose (MongoDB), JWT, Bcrypt, CORS, Morgan
- Testing: Jest, Supertest (backend)

## Repository Structure
- frontend/ — React SPA
- backend/ — Express REST API

## Prerequisites
- Node.js 18+ and npm
- MongoDB instance (local or hosted)

## Quick Start
1. Install dependencies
   - In `frontend/`: `npm install`
   - In `backend/`: `npm install`
2. Configure environment
   - Copy `backend/.env.example` to `backend/.env` and define:
     - `PORT` — Server port
     - `MONGODB_URI` — MongoDB connection string
     - `JWT_SECRET` — Secret used to sign JWTs
     - `NODE_ENV` — Runtime environment (development | test | production)
   - Optional: `backend/.env.test` for tests (e.g., in-memory Mongo)
3. Run the apps (two terminals)
   - Backend: from `backend/` run `npm run dev`
   - Frontend: from `frontend/` run `npm start`

By default, the frontend proxies API calls to `http://localhost:5000` (configured in `frontend/package.json`).

## Scripts
### Frontend (in `frontend/`)
- `npm start` — Start CRA dev server
- `npm run build` — Production build
- `npm test` — Run tests (non-watch)

### Backend (in `backend/`)
- `npm start` — Start server
- `npm run dev` — Start with nodemon
- `npm test` — Run Jest tests with `.env.test`
- `npm run test:coverage` — Coverage report

## API Overview
Base URL: `/api`
- `/api/auth` — Authentication
- `/api/movies` — Movies catalog
- `/api/bookings` — Ticket bookings
- `/api/users` — User profile and actions
- `/api/admin` — Admin endpoints

In development, health check: `GET /api/test` → `{ message: "API is working!" }`

## Production Build
- Run `npm run build` in `frontend/`
- Set `NODE_ENV=production` in backend
- The backend will statically serve `frontend/build` and handle SPA routing.

## Testing (Backend)
- Unit/integration tests via Jest and Supertest: `npm test`
- Coverage thresholds enforced; reports in `backend/coverage/`

## Environment Files
- `backend/.env` and `backend/.env.test` are ignored by Git
- `backend/.env.example` is tracked and documents required variables (no secrets). Copy it to create your local `.env`.

## Notes
- If ports differ, update `frontend/package.json` `proxy` or use full API URLs
- Ensure MongoDB is reachable from the backend host

## License
Add a license if needed.
