# 2TOR backend — Commit 5

Express API with a MongoDB connection and interview persistence using Mongoose.

## Configure MongoDB Atlas

1. Copy `.env.example` to `.env` in this folder.
2. In Atlas, create a database user and allow your current IP address under Network Access.
3. From your cluster, choose **Connect → Drivers** and copy the connection string.
4. Replace the `MONGODB_URI` example in `.env` with Atlas's URI. Replace its password placeholder with your database user's password and use `2tor` as the database name.

The `.env` file is ignored by Git. Keep your Atlas username and password there; do not put them in source files or commit them.

## Run the API

```sh
npm install
npm run dev
```

The API waits for MongoDB to connect before listening on port 5000. Open `http://localhost:5000/api/health`; a connected database returns `"status": "ok"` and `"database": "connected"`.

## Interview endpoints

- `GET /api/interviews` — list interviews, soonest first.
- `POST /api/interviews` — create an interview with `type`, `role`, and a future ISO `scheduledAt` value.
- `PATCH /api/interviews/:id/cancel` — cancel an interview.

To stop the server, press `Ctrl+C` in its terminal.
