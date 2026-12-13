# Server.js — Visual Walkthrough

This page documents the backend startup sequence and the relationships around `server/src/server.js`, based on the supplied visual audit screenshots.

## 1. Server execution flow

![Server execution flow](./images/01-server-execution-flow.webp)

The diagram shows the startup path from importing dependencies and loading environment configuration through Express/CORS setup, JSON parsing, health route registration, API route groups, central error handling, MongoDB connection, and finally listening on the configured port. The diagram also shows the failure path: log the database error and exit.

## 2. File dependency and impact map

![File dependency and impact map](./images/02-file-dependency-impact-map.webp)

The central entry point is `server/src/server.js`. The screenshot identifies direct route/dependency links to `authRoutes.js`, `projectRoutes.js`, `taskRoutes.js`, `dashboardRoutes.js`, Express/Mongoose, and CORS/dotenv. Indirect dependencies include middleware, controllers, models, MongoDB, and the client API/App files.

## 3. Confirmed working connections

![Confirmed working connections and verification dashboard](./images/06-verification-and-checklist.webp)

Static inspection in the supplied audit records these connections: `GET /api/health` returns `{ "status": "ok" }`; `express.json()` runs before API routes; all four route groups are mounted; MongoDB connection is awaited before listening; database connection failure is logged and exits the process; and central error middleware is registered after routes.

## Related audit documents

- [Bug investigation and impact report](./bugs.md)
- [Architecture report](../ARCHITECTURE_REPORT.md)
- [Full codebase audit](../FULL_CODEBASE_AUDIT.md)

> Note: The screenshots describe static inspection and proposed verification. Items marked pending should not be interpreted as runtime-tested.
