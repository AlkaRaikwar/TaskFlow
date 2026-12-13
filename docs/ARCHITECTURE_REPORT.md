# TaskFlow Architecture Understanding Report

React starts at client/index.html, mounts main.jsx, and wraps App.jsx in BrowserRouter. App manages login/session state and dashboard UI. Axios requests go through client/src/api.js, which attaches the bearer token. Vite proxies /api to Express in local development; deployments can set VITE_API_BASE_URL.

Express starts in server/src/server.js, loads environment variables, applies CORS/JSON parsing, mounts route groups, registers JSON 404 and central error middleware, validates required config, connects MongoDB, then listens.

| API | Route | Controller | Models |
|---|---|---|---|
| /api/auth | authRoutes.js | authController.js | User |
| /api/projects | projectRoutes.js | projectController.js | Project, Task, Comment |
| /api/tasks | taskRoutes.js | taskController.js | Task, Project, Comment |
| /api/dashboard | dashboardRoutes.js | dashboardController.js | Task, Project |

Protected groups run protect before controllers. Async controller routes use asyncHandler so Express 4 promise rejections reach errorHandler.

Project references owner/members (User). Task references Project, creator and optional assignee (User). Comment references Task and author (User). Project deletion removes related comments/tasks before deleting the project.

Seed requires ALLOW_DESTRUCTIVE_SEED=true and a TaskFlow training/test DB URI. Never run against production or valuable data.
