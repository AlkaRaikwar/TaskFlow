# Comment.js — Task comment schema

**Source:** [Comment.js](Comment.js)

## Fields
- `task`: required ObjectId reference to Task.
- `author`: required ObjectId reference to User.
- `body`: required trimmed string.
- Timestamps: createdAt and updatedAt.

## Relationship
A comment belongs to one task and has one author. Comments are loaded by task ID and sorted oldest-first in taskController.

## Index
`{ task: 1, createdAt: 1 }` supports retrieving a task's comments in chronological order.

## Lifecycle / authorization
taskController verifies the task and project access before reading or creating comments. Deleting a task removes its comments; deleting a project removes comments for all its tasks (SV-009/SV-010).
