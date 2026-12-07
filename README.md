# Job Application Tracker

A full-stack tracker for applications, status progress, role-specific fields, and follow-up notes.

## Stack

- React + Vite frontend
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT-based authentication

## Run locally

1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and a strong `JWT_SECRET`.
2. Install dependencies: `npm run install:all`
3. Start MongoDB, then run: `npm run dev`
4. Open the URL Vite displays (normally `http://localhost:5173`).

The API is served at `http://localhost:5000/api` by default. Set `VITE_API_URL` in a client `.env` file if the API has another address.

## API routes

- `POST /api/auth/register`, `POST /api/auth/login`
- `GET, POST /api/applications`
- `PATCH, DELETE /api/applications/:id`
- `POST /api/applications/:id/notes`

 Currently working on the login feature.