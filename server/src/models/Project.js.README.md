# Project.js — Project schema

**Source:** [Project.js](Project.js)

## Fields
- `name`: required trimmed string.
- `description`: string defaulting to empty.
- `owner`: required ObjectId reference to User.
- `members`: array of User ObjectId references.
- Timestamps: createdAt and updatedAt.

## Relationship map
```mermaid
flowchart LR
 U[User] -->|owner| P[Project]
 U -->|member| P
 P -->|project ref| T[Task]
```

## Query indexes
Indexes on `owner` and `members` support project visibility queries used by projectController, taskController and dashboardController.

## Used by
Project controller manages CRUD; Task controller resolves project access; dashboard controller finds projects before counting tasks.

## Authorization reminder
Schema references do not enforce access by themselves. Controller logic must check owner/member/admin permissions on every project-scoped operation.
