# 2TOR backend — Commit 4

Express 5 API foundation with a health endpoint. MongoDB and interview routes will be added in a later commit.

## Run the API

```sh
npm install
npm run dev
```

The development command uses Node's built-in watch mode, so changes to the server files restart the process.

Open `http://localhost:5000/api/health`. A JSON response with `"status": "ok"` means the server is running.

To stop the server, press `Ctrl+C` in its terminal.
