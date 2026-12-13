# TaskFlow Rectification Report

Each implemented change is annotated near its source with a BUG FIX SV-XXX comment. Buggy logic was replaced with safer code, not merely commented out.

| ID | Fix | Main files |
|---|---|---|
| SV-001 | CORS allowlist from CLIENT_URL | server.js |
| SV-002 | Express 4 async rejection wrapper | middleware/asyncHandler.js; route modules |
| SV-003 | JSON 404 before error middleware | middleware/errorHandler.js; server.js |
| SV-004 | Validate MONGO_URI, JWT_SECRET and PORT | server.js |
| SV-005 | Project owner/admin checks | projectController.js |
| SV-006 | Scope task operations to accessible projects | taskController.js |
| SV-007 | Safe field allowlists on updates | projectController.js; taskController.js |
| SV-008 | Project/assignee membership validation | taskController.js |
| SV-009 | Task existence/access checks for comments | taskController.js |
| SV-010 | Dependent comment/task cleanup on project deletion | projectController.js |
| SV-011 | Escape/cap regex search; add task/comment indexes | taskController.js; Task.js; Comment.js |
| SV-012 | Per-IP auth throttling (10 per 15 minutes per process) | authRateLimit.js; authRoutes.js |
| SV-013 | /api/auth/me and client session restoration | authController.js; authRoutes.js; App.jsx |
| SV-014 | VITE_API_BASE_URL and Vite dev proxy | api.js; vite.config.js |

Additional hardening: distinguish JWT errors from database errors; hide internal server error messages; normalize/validate email and password length; guard destructive seed execution.

Limitations: Project cleanup is sequential, not transactional. The rate limiter is process-local; use a shared store for multi-instance deployments. No live MongoDB integration, cross-user authorization, CORS browser, or penetration tests were run.
