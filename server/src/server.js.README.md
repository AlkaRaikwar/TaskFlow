# server.js — Backend bootstrap

**Source:** [server.js](server.js)

## Purpose
Creates the Express application, configures cross-origin and JSON handling, mounts API routes, installs fallback error responses, validates environment configuration, connects MongoDB, and only then starts listening.

## Execution flow

```mermaid
flowchart TD
 A[dotenv.config] --> B[Build CORS allowlist]
 B --> C[Create Express app]
 C --> D[CORS + JSON limit]
 D --> E[Health endpoint]
 E --> F[Mount auth / projects / tasks / dashboard]
 F --> G[404 middleware]
 G --> H[Central error handler]
 H --> I[Validate MONGO_URI + JWT_SECRET + PORT]
 I --> J[Connect MongoDB]
 J --> K[Start HTTP listener]
```

## Direct dependencies
- Express: HTTP application and middleware pipeline.
- Mongoose: MongoDB connection.
- cors: origin allowlist and credentials policy.
- dotenv: loads local environment variables.
- Route modules: auth, project, task and dashboard endpoints.
- errorHandler module: JSON 404 and final error serialization.

## Important configuration
| Variable | Meaning |
|---|---|
| `MONGO_URI` | MongoDB connection string; required |
| `JWT_SECRET` | Token signing/verification secret; required |
| `PORT` | Integer 1–65535; defaults to 5000 |
| `CLIENT_URL` | Comma-separated allowed browser origins; defaults to localhost:5173 |

## Bug fixes recorded here
- **SV-001 — CORS policy:** previously permissive/default behavior could allow unintended browser origins. The current allowlist only accepts configured origins (requests without an Origin header are allowed for non-browser clients).
- **SV-003 — unknown endpoints:** a JSON 404 handler is mounted after API routes.
- **SV-004 — unsafe startup configuration:** required environment values and port range are checked before DB startup. The HTTP listener starts only after MongoDB connects.

## Failure path
A MongoDB connection failure logs a concise message and exits with a non-zero process status. An unhandled request error is passed to the central error handler by async route wrappers.

## Review notes
The allowlist is exact string matching; configure every required frontend origin explicitly. CORS is not an authentication or authorization mechanism.
