# asyncHandler.js — Express 4 async error bridge

**Source:** [asyncHandler.js](asyncHandler.js)

## Purpose
Wraps async route/controller functions so a rejected Promise is passed to Express `next(error)`.

## Flow
```mermaid
flowchart TD
 A[Express invokes wrapped handler] --> B[Promise.resolve(handler(...))]
 B --> C{Promise rejects?}
 C -- No --> D[Normal response path]
 C -- Yes --> E[catch(next)]
 E --> F[Central errorHandler]
```

## Why it exists
This project uses Express 4. Async handler rejections are not automatically forwarded to Express error middleware in the same way as Express 5. Without a wrapper, rejected controller Promises can become unhandled and leave requests hanging.

## Integration
Route modules import this helper and wrap controller handlers, e.g. `router.get("/", asyncHandler(getDashboard))`.

## Bug fix SV-002
Added a reusable Promise rejection bridge and a Node test proving a rejected async handler reaches `next`.

## Maintenance
Every async controller mounted directly as a route handler should be wrapped unless the application migrates to a framework/runtime with equivalent built-in behavior.
