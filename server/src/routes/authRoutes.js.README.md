# authRoutes.js — Authentication endpoints

**Source:** [authRoutes.js](authRoutes.js)

## Route table
| Method | Path under /api/auth | Middleware → handler |
|---|---|---|
| POST | /register | authRateLimit → asyncHandler(register) |
| POST | /login | authRateLimit → asyncHandler(login) |
| GET | /me | protect → asyncHandler(getCurrentUser) |

## Flow
```mermaid
flowchart LR
 A[POST register/login] --> B[IP rate limiter] --> C[Controller wrapper] --> D[Auth controller]
 E[GET me] --> F[protect JWT] --> G[asyncHandler] --> H[getCurrentUser]
```

## Dependencies
Express Router, authController exports, auth middleware, asyncHandler and authRateLimit.

## Fixes represented
- **SV-002:** async handlers forward Promise rejections.
- **SV-012:** registration and login are throttled.
- **SV-013:** protected `/me` endpoint returns the current safe user profile for session restoration.

## Mount point
`server.js` mounts this router at `/api/auth`. Do not duplicate the `/api/auth` prefix inside route paths.
