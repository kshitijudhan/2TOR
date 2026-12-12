# 2TOR — Practice with purpose

2TOR is a beginner-friendly mock interview practice app. Users can schedule practice sessions, save feedback and scores, and review their progress.

## Project summary

Pronounced “Tutor,” 2TOR gives students and job seekers one place to prepare for interviews. Practice sessions, question prompts, and feedback are often tracked separately; 2TOR brings scheduling, preparation, and reflection together in a small web app.

The app supports individual practice. It does not provide live video calls or AI-generated interview feedback.

## Features

- Create an account, sign in, and update the profile name.
- Schedule mock interviews for 30, 45, or 60 minutes.
- Cancel scheduled sessions or mark them completed with a score and feedback note.
- Review past sessions with status filters and pagination.
- Practice common behavioral, technical, and project questions.
- View upcoming sessions, practice totals, and recent scores on the dashboard.

## Tech stack

- Frontend: React, Vite, Tailwind CSS, shadcn/ui, Lucide, React Router, and Redux Toolkit.
- Backend: Node.js, Express, MongoDB, and Mongoose.
- Authentication: JWT tokens and bcrypt password hashing.

## Architecture

The frontend is hosted on Vercel, the Express API runs on Render, and MongoDB Atlas stores user and interview data.

```text
Browser (React + Redux)
  → HTTPS requests with a JWT
  → Express API (Render)
  → Mongoose models
  → MongoDB Atlas
  → JSON response back to the browser
```

## Database design

| Collection | Main fields | Purpose |
| --- | --- | --- |
| `User` | name, unique email, hashed password | Stores each account. Passwords are excluded from normal queries. |
| `Interview` | userId, type, role, scheduledAt, duration, status, score, feedback | Stores a practice session and its outcome. `userId` links it to its owner. |

Both schemas use timestamps. The interview schema indexes `userId`; protected interview routes scope queries to the signed-in account.

## API overview

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Check API and database readiness. |
| `POST` | `/api/auth/register` | Public | Create an account and return a JWT. |
| `POST` | `/api/auth/login` | Public | Verify credentials and return a JWT. |
| `GET`, `PATCH` | `/api/auth/me` | Signed-in user | Read the account profile or update its display name. |
| `GET`, `POST` | `/api/interviews` | Signed-in user | List the user’s sessions or schedule a session. |
| `PATCH` | `/api/interviews/:id/cancel` | Signed-in user | Cancel a scheduled session. |
| `PATCH` | `/api/interviews/:id/complete` | Signed-in user | Complete a session and save score and feedback. |

The API checks session lengths, future dates, role names, scores, and feedback on the server. Backend validation checks run with Node’s built-in test runner using `npm test` from `backend/`.

## Project structure

```text
backend/src/
  config/       MongoDB connection
  middleware/   JWT authentication
  models/       User and Interview schemas
  routes/       Auth and interview endpoints
  utils/        Token and interview validation helpers

frontend/src/
  app/          Redux store
  components/   Shared UI components
  features/     Auth, interviews, and preparation pages
  lib/          API client and shared utilities
```

## Run locally

You’ll need Node.js with npm and access to a MongoDB database, such as MongoDB Atlas.

### 1. Configure and start the backend

Create a local `backend/.env` file and set these variables:

- `MONGODB_URI` — your MongoDB connection string.
- `JWT_SECRET` — a private random signing secret.
- `PORT` — optional; defaults to `5000`.
- `CLIENT_URL` — optional; defaults to `http://localhost:5173`.
- `MONGO_DBNAME` — optional database name.

Keep `backend/.env` private and out of Git. From the `backend/` folder, run:

```sh
npm install
npm run dev
```

### 2. Start the frontend

In another terminal, from the `frontend/` folder, run:

```sh
npm install
npm run dev
```

Open the local address Vite prints and create an account. The frontend uses `http://localhost:5000/api` by default. To use another API address, set `VITE_API_URL` for the Vite app.

## Checks

Run the backend validation checks from `backend/`:

```sh
npm test
```

Create a frontend production build from `frontend/`:

```sh
npm run build
```

## Deployment setup

The repository includes a Render Blueprint for the API and a Vercel rewrite for the frontend. The API Blueprint requests Render's Free compute plan. Free services can spin down when idle and may take about a minute to wake up. These files configure the services; you still need to connect the repository and enter the production addresses in each provider.

1. Deploy the frontend from the `frontend/` folder in Vercel. The rewrite sends app routes such as `/history` back to the React app.
2. Create the API service from `render.yaml` in Render. Enter `MONGODB_URI`, `MONGO_DBNAME`, and the frontend's deployed URL for `CLIENT_URL`. Render generates `JWT_SECRET` for the service.
3. Copy the API's public URL and set `VITE_API_URL` in Vercel to that URL ending in `/api`, then redeploy the frontend.
4. Check the API's `/api/health` address and try signing in and scheduling a session on the deployed site.

Live app: [2TOR](https://2-tor.vercel.app/). API readiness: [health endpoint](https://twotor-api.onrender.com/api/health).

The frontend build reads `VITE_API_URL` when it is built. After changing it in Vercel, redeploy so the new API address is included in the site.

## Project folders

```text
backend/   Express API, MongoDB models, authentication, and validation checks
frontend/  React application and Vite configuration
```
