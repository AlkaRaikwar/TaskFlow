# dashboardController.js — Dashboard summary

**Source:** [dashboardController.js](dashboardController.js)

## Export
`getDashboard(req,res)` returns task totals for projects the signed-in user owns or belongs to.

## Data flow
```mermaid
flowchart TD
 A[req.user._id] --> B[Find owned/member projects]
 B --> C[Collect project IDs]
 C --> D[Find tasks in those projects]
 D --> E[Count total / done / in-progress]
 E --> F[Calculate pending + completion rate]
 F --> G[JSON summary]
```

## Dependencies
Project model determines accessible project IDs; Task model provides task records. Authentication middleware must run before this controller so `req.user` exists.

## Response fields
`total`, `completed`, `inProgress`, `pending`, and integer `completionRate` percentage. Empty workspaces return a zero completion rate rather than dividing by zero.

## Correctness fix
Dashboard counts are scoped to the same owned/member project set used by the task list. This avoids showing unrelated users' task totals.

## Performance note
The current implementation loads matching task documents into application memory to count statuses. For larger datasets, use MongoDB aggregation with grouped counts and a project-membership match.
