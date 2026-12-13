# TaskFlow Client — Developer Guide

## Entry and runtime
```mermaid
flowchart TD
 A[index.html] --> B[src/main.jsx]
 B --> C[BrowserRouter + App]
 C --> D[Login / Dashboard]
 D --> E[src/api.js Axios client]
 E --> F[/api backend]
 B --> G[src/styles.css]
```

## File guides
- [index.html](index.html.README.md) — HTML shell and React mount point.
- [App.jsx](src/App.jsx.README.md) — authentication UI, dashboard and session restoration.
- [api.js](src/api.js.README.md) — Axios base URL and Bearer token interceptor.
- [main.jsx](src/main.jsx.README.md) — React bootstrap and router.
- [styles.css](src/styles.css.README.md) — global styling.
- [vite.config.js](vite.config.js.README.md) — local API proxy.
- [.env.example](.env.example.README.md) — frontend environment variables.
- [package.json](package.json.README.md) — scripts and dependencies.

## Local development
Install dependencies in this directory, configure `VITE_API_BASE_URL` only when the default same-origin `/api` route is not suitable, then run the Vite dev script. The local proxy forwards `/api` to the Express server at port 5000.

## Verification note
A previous client dependency installation timed out, so the production build was not verified in that run. Do not treat the source documentation as build evidence.
