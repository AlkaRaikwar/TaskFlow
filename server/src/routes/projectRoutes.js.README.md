# projectRoutes.js — Project endpoints

**Source:** [projectRoutes.js](projectRoutes.js)

## Route table
| Method | Path under /api/projects | Controller |
|---|---|---|
| GET | / | listProjects |
| POST | / | createProject |
| PUT | /:id | updateProject |
| DELETE | /:id | deleteProject |

Every route passes through router-wide `protect` and each async controller is wrapped with `asyncHandler`.

## Flow
```mermaid
flowchart TD
 A[/api/projects request/] --> B[protect]
 B --> C{HTTP method}
 C --> D[listProjects]
 C --> E[createProject]
 C --> F[updateProject]
 C --> G[deleteProject]
 D --> H[asyncHandler error forwarding]
 E --> H
 F --> H
 G --> H
```

## Dependencies
Express Router, auth middleware, asyncHandler, projectController.

## Authorization detail
Authentication is applied here; owner/admin checks for modifying/deleting a project are enforced inside projectController. Do not treat a valid login as permission to manage every project.
