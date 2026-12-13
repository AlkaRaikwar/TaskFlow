# projectController.js — Project CRUD and ownership

**Source:** [projectController.js](projectController.js)

## Exports
- `listProjects`: lists projects owned by or shared with the current user.
- `createProject`: creates a project and makes the creator its owner/member.
- `updateProject`: validates ID, checks owner/admin permission, updates only name/description.
- `deleteProject`: validates ID, checks owner/admin permission, removes dependent comments/tasks, then project.

## Access and deletion flow
```mermaid
flowchart TD
 A[Protected request] --> B[Load project]
 B --> C{Exists?}
 C -- No --> D[404]
 C -- Yes --> E{Owner or admin?}
 E -- No --> F[403]
 E -- Yes --> G{Operation}
 G -- Update --> H[Allowlisted fields only]
 G -- Delete --> I[Find task IDs]
 I --> J[Delete comments]
 J --> K[Delete tasks]
 K --> L[Delete project]
```

## Dependencies
Project is the primary record. Task and Comment are used for cleanup when a project is deleted. Mongoose validates ObjectIds.

## Bug fixes
- **SV-005:** update/delete require project owner or admin.
- **SV-007:** update accepts only name and description, preventing mass assignment of owner/members or other protected fields.
- **SV-010:** related comments and tasks are removed before deleting the project.
- Invalid project IDs return 400; missing projects return 404.

## Consistency note
The multi-collection delete is sequential but not wrapped in a MongoDB transaction. If partial-failure atomicity is required, use transactions on a replica set and add integration tests.
