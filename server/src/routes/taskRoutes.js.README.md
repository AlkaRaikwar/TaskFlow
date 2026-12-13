# taskRoutes.js — Task and comment endpoints

**Source:** [taskRoutes.js](taskRoutes.js)

## Route table
| Method | Path under /api/tasks | Controller |
|---|---|---|
| GET | / | listTasks |
| POST | / | createTask |
| PUT | /:id | updateTask |
| DELETE | /:id | deleteTask |
| GET | /:id/comments | getComments |
| POST | /:id/comments | addComment |

All routes use router-wide `protect` and asyncHandler wrappers.

## Flow
```mermaid
flowchart TD
 A[/api/tasks request/] --> B[protect]
 B --> C{Path + method}
 C --> D[Task controller]
 D --> E[Project access check]
 E --> F[Task / Comment model]
```

## Dependencies
Express Router, protect, asyncHandler and taskController functions.

## Security boundary
The route layer authenticates the caller. The controller performs project-level authorization for list, task mutation and comment access. Keep these checks in place when adding endpoints.
