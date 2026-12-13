# TaskFlow Server — Developer Guide

> Backend entry point and module index. This guide links to file-level guides; it does not replace them.

## Runtime overview

```mermaid
flowchart TD
  A[HTTP request] --> B[server.js / Express]
  B --> C[CORS + JSON parser]
  C --> D[Route module]
  D --> E[protect middleware]
  E --> F[asyncHandler]
  F --> G[Controller]
  G --> H[Mongoose Model]
  H --> I[(MongoDB)]
  G --> J[JSON response]
  B --> K[notFound]
  K --> L[errorHandler]
```

## Folder map

| Area | Responsibility |
|---|---|
| `src/server.js` | Environment checks, middleware, routes, DB startup |
| `src/routes/` | HTTP method + URL to middleware/controller mapping |
| `src/middleware/` | Authentication, async error forwarding, rate limit, error responses |
| `src/controllers/` | Request validation, authorization and business logic |
| `src/models/` | Mongoose schemas, references and indexes |
| `src/seed.js` | Explicitly guarded training-data setup |
| `test/` | Node built-in tests for core middleware |

## File-level guides

### Server bootstrap
- [server.js guide](src/server.js.README.md)
- [seed.js guide](src/seed.js.README.md)

### Middleware
- [auth.js](src/middleware/auth.js.README.md)
- [asyncHandler.js](src/middleware/asyncHandler.js.README.md)
- [authRateLimit.js](src/middleware/authRateLimit.js.README.md)
- [errorHandler.js](src/middleware/errorHandler.js.README.md)

### Controllers
- [authController.js](src/controllers/authController.js.README.md)
- [dashboardController.js](src/controllers/dashboardController.js.README.md)
- [projectController.js](src/controllers/projectController.js.README.md)
- [taskController.js](src/controllers/taskController.js.README.md)

### Routes
- [authRoutes.js](src/routes/authRoutes.js.README.md)
- [dashboardRoutes.js](src/routes/dashboardRoutes.js.README.md)
- [projectRoutes.js](src/routes/projectRoutes.js.README.md)
- [taskRoutes.js](src/routes/taskRoutes.js.README.md)

### Models
- [User.js](src/models/User.js.README.md)
- [Project.js](src/models/Project.js.README.md)
- [Task.js](src/models/Task.js.README.md)
- [Comment.js](src/models/Comment.js.README.md)

## Local setup

1. Run `npm install` inside `server/`.
2. Copy `.env.example` to `.env` and set `MONGO_URI`, a long random `JWT_SECRET`, and allowed `CLIENT_URL`.
3. Run `npm run dev`.
4. Run tests with `npm test`.

Do not commit real secrets. The seed script deletes data and refuses to run unless destructive seeding is explicitly enabled against a training/test database.

## API route map

| Base path | Route module | Authentication |
|---|---|---|
| `/api/auth` | authRoutes | register/login rate-limited; /me protected |
| `/api/projects` | projectRoutes | all routes protected |
| `/api/tasks` | taskRoutes | all routes protected |
| `/api/dashboard` | dashboardRoutes | all routes protected |

## Verification boundary

The repository currently includes four automated middleware tests. Syntax checks were run for server JavaScript. MongoDB-backed integration tests and a full browser/client production build were not completed in the earlier verification run; do not interpret this guide as claiming those checks passed.
