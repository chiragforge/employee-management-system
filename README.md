# Employee Management System

A full-stack employee management app with a React frontend and a Node.js/Express backend. The backend uses Mongoose to store employee records in MongoDB. The frontend calls the backend REST API on `http://localhost:5000`.

## Project structure

- `client/` — React 19 single-page app, built with Vite. It contains the employee list and add, edit, and delete flows.
- `server/` — Express API, employee routes/controllers, Mongoose model, and MongoDB connection.
- `EMS REACT APP.docx` — project requirements/reference document.

The API exposes `GET /api/health` and employee CRUD endpoints under `/api/employees`. Employee records support employee code, name, email, department, date of birth, hire date, shift, city, state, employment status, phone, and job title according to the current model. The current frontend displays and edits the fields implemented in its forms.

## Requirements

- Node.js and npm
- A MongoDB server, local or hosted

## Local configuration

Create `server/.env` with the values for your environment:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ems
```

`MONGO_URI` must be a MongoDB connection string that the backend can access. Keep credentials and other secrets in local environment files; `.env` files are ignored by Git. The example URI above is for a local MongoDB instance and is not a real credential.

## Run the backend

In a terminal:

```powershell
cd server
npm ci
npm run dev
```

The server connects to MongoDB and listens on the configured `PORT` (5000 by default). For a non-development start, use `npm start`.

## Run the frontend

In a second terminal:

```powershell
cd client
npm ci
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The backend CORS configuration currently allows that local origin.

## Checks

From `client/`, `npm run lint` runs ESLint and `npm run build` creates the production build in `client/dist/`. The backend currently defines `start` and `dev` scripts only; it has no dedicated lint, test, or build scripts.
