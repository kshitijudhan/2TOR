# 2TOR backend — Commit 7

Express API with MongoDB, interview endpoints, and basic account registration and login.

## Configure the backend

Create `backend/.env` from `.env.example` if you have not already. Set your MongoDB Atlas connection string and add a private `JWT_SECRET` value. Keep `.env` out of Git.

For a random secret, run `node -p "require('node:crypto').randomBytes(32).toString('hex')"` and paste the result into `.env` as `JWT_SECRET=...`. Do not share or commit that value.

## Run the API

```sh
npm install
npm run dev
```

The server connects to MongoDB before it starts listening.

## Account endpoints

- `POST /api/auth/register` — create an account with `name`, `email`, and `password`.
- `POST /api/auth/login` — sign in with `email` and `password`.
- `GET /api/auth/me` — check a sign-in token with an `Authorization: Bearer <token>` header.

Passwords are saved as bcrypt hashes. Successful registration and login return a signed token that expires after seven days.
