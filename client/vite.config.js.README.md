# vite.config.js — Vite development server

**Source:** [vite.config.js](vite.config.js)

## Purpose
Configures the Vite dev server and proxies API requests from the frontend origin to the Express backend.

## Request flow
```mermaid
flowchart LR
 A[Browser :5173 /api/*] --> B[Vite proxy]
 B --> C[Express :5000 /api/*]
 C --> D[JSON response]
```

## Bug fix SV-014
The `/api` proxy targets `http://localhost:5000`, allowing the frontend to use a same-origin relative API base during local development rather than hard-coding the backend URL in components.

## Dependencies
Vite and the React Vite plugin, configured in client/package.json.

## Environment distinction
This proxy is for local development. Production deployments must route `/api` to the backend or set `VITE_API_BASE_URL` to the deployed API origin.
