# 2TOR frontend

## Commit 1 — Frontend foundation

React + Vite starter with Tailwind CSS v4 and the initial 2TOR screen.

## Commit 2 — UI foundation and app shell

shadcn/ui is configured with the Nova preset, Radix primitives, Lucide icons, and a `@/` source alias. React Router provides the first dashboard and navigation routes.

## Commit 3 — Interview scheduling prototype

The Interviews page provides a form to schedule or cancel mock interview sessions.

## Commit 6 — Connect the frontend to the backend

The interview list and dashboard now load from the Express API. Scheduling and canceling send requests to the backend, where Mongoose saves the changes in MongoDB.

## Run the app

Run the backend and frontend in separate terminals. Start the backend from `backend/` with `npm run dev`, then start the frontend from this folder with `npm run dev`.
