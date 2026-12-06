# 2TOR frontend

## Commit 1 — Frontend foundation

React + Vite starter with Tailwind CSS v4 and the initial 2TOR screen.

## Commit 2 — UI foundation and app shell

shadcn/ui is configured with the Nova preset, Radix primitives, Lucide icons, and a `@/` source alias. React Router provides the first dashboard and navigation routes.

## Commit 3 — Interview scheduling prototype

The Interviews page lets you create and cancel mock interview sessions. Redux Toolkit shares those sessions with the dashboard. This commit keeps data in the browser's running app state; the next backend work will save bookings in MongoDB.

## Start the app

```sh
npm install
npm run dev
```

Open the local address Vite prints.

## Check a production build

```sh
npm run build
```
