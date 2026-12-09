# 2TOR — Practice with purpose

2TOR is a beginner-friendly mock interview practice app. Users can schedule practice sessions, save feedback and scores, and review their progress.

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

The frontend build reads `VITE_API_URL` when it is built. After changing it in Vercel, redeploy so the new API address is included in the site.

## Project folders

```text
backend/   Express API, MongoDB models, authentication, and validation checks
frontend/  React application and Vite configuration
```
