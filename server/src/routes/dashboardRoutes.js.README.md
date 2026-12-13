# dashboardRoutes.js — Dashboard API route

**Source:** [dashboardRoutes.js](dashboardRoutes.js)

## Route
`GET /api/dashboard/` → `protect` → `asyncHandler(getDashboard)`.

## Flow
```mermaid
flowchart LR
 A[GET /api/dashboard] --> B[protect]
 B --> C[asyncHandler]
 C --> D[getDashboard controller]
```

## Dependencies
Express Router, protect middleware, asyncHandler and dashboardController.

## Security
Router-wide `router.use(protect)` means every route added to this router is authenticated by default. The controller scopes counts to the current user's accessible projects.

## Mount point
Mounted at `/api/dashboard` by server.js.
