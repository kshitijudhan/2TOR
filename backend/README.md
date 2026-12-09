# 2TOR backend

Express API with MongoDB, account registration/login, and account-owned interviews.

## Configure the backend

Set `MONGODB_URI`, `MONGO_DBNAME`, `PORT`, `CLIENT_URL`, and `JWT_SECRET` in the ignored `backend/.env` file. Keep Atlas credentials and the signing secret private.

## Run the API

```sh
npm install
npm run dev
```

The server connects to MongoDB before it starts listening.

## Run backend checks

```sh
npm test
```

## Main API routes

- `POST /api/auth/register` — create an account.
- `POST /api/auth/login` — sign in and receive a token.
- `GET /api/auth/me` — return the signed-in account.
- `PATCH /api/auth/me` — update the signed-in account's display name.
- `GET /api/interviews` — list the signed-in account's sessions.
- `POST /api/interviews` — schedule a 30, 45, or 60 minute session for the signed-in account.
- `PATCH /api/interviews/:id/cancel` — cancel one of that account's scheduled sessions.
- `PATCH /api/interviews/:id/complete` — complete a session and save its score and feedback.
