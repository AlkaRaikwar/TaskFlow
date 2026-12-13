# Task.js — Task schema

**Source:** [Task.js](Task.js)

## Fields
| Field | Rule | Meaning |
|---|---|---|
| title | required, trimmed | Task title |
| description | default empty | Detail |
| status | todo / in-progress / done | Workflow state |
| priority | low / medium / high | Priority |
| project | required Project ref | Parent project |
| assignee | optional User ref | Responsible member |
| createdBy | required User ref | Creator |
| dueDate | Date | Optional deadline |

Timestamps are enabled.

## Relationship map
```mermaid
flowchart LR
 P[Project] --> T[Task]
 U1[User / assignee] --> T
 U2[User / creator] --> T
 T --> C[Comment]
```

## Indexes
- `{ project, status, createdAt }` helps project/status views and newest-first ordering.
- `{ project, createdAt }` helps project task lists sorted newest first.

## Bug/performance fix SV-011
Added indexes for common project-scoped task reads. Search regex safety is implemented in taskController, not in this schema.
