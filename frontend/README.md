# 2TOR frontend — Commit 1

React + Vite starter with Tailwind CSS v4 wired through Vite's official plugin.

## Start the app

```sh
npm install
npm run dev
```

Open the local address Vite prints. You should see a 2TOR welcome card with a light stone background and indigo accents.

## Check a production build

```sh
npm run build
```

The build should finish successfully and create `dist/`.

## What the setup does

- `index.html` is Vite's browser entry point and provides the page title and responsive viewport.
- `src/main.jsx` mounts the React app into `#root`.
- `src/App.jsx` is the first screen; the Tailwind utility classes provide its layout and styling.
- `src/index.css` imports Tailwind v4 and holds only a few global browser defaults.
- `vite.config.js` connects React and Tailwind to Vite's development server and build.

Next commit: add the UI foundation (shadcn/ui, Lucide React) and establish the app shell before building features.
