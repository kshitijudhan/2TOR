# 2TOR frontend

## What is here

- React + Vite with Tailwind CSS, shadcn/ui, and Lucide icons.
- Sign-in and account creation screens connected to the backend.
- A profile page to update the account display name.
- Account-owned interview scheduling and cancellation.
- Session lengths of 30, 45, or 60 minutes.
- Session completion with a 1–5 score and feedback note.
- History filters and simple pagination.
- Interview preparation questions with topic filters and answer tips.
- Dashboard summaries and recent completed sessions.

## Run the app

Start the backend first in `backend/` with `npm run dev`. In a second terminal, run this from `frontend/`:

```sh
npm run dev
```

Open the local address Vite prints, then create an account or sign in.

The app uses `http://localhost:5000/api` by default. Set `VITE_API_URL` if the backend uses another address.
