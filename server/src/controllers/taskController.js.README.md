# taskController.js — Tasks and comments

**Source:** [taskController.js](taskController.js)

## Exports
`listTasks`, `createTask`, `updateTask`, `deleteTask`, `addComment`, `getComments`.

## Access-control pipeline
```mermaid
flowchart TD
 A[Task request] --> B[Resolve accessible projects]
 B --> C[Find task / related project]
 C --> D{Project accessible?}
 D -- No --> E[403]
 D -- Yes --> F[Perform allowed task/comment action]
```

## Important helpers
- `accessibleProjects(userId)`: owned/member project query.
- `canAccessProject(project,user)`: admin, owner or member access.
- `escapeRegex(value)`: escapes regex metacharacters so search input is literal.
- `findAuthorizedTask(id,user)`: validates task ID, loads task and project, checks access.

## Bug fixes
- **SV-006:** task listing is scoped to accessible projects. A supplied project filter is validated and checked against the same allowlist before narrowing results.
- **SV-007:** task updates accept only title, description, status, priority, dueDate and a separately validated assignee.
- **SV-008:** task creation checks project access and requires assignees to be project members/owners.
- **SV-009:** comment reads/writes first validate task existence and project access.
- **SV-011:** search text is capped at 80 characters and regex-escaped.

## Data relationships
Task references Project, User (assignee and creator); Comment references Task and User author. Deleting a task removes its comments.

## Review notes
The controller uses application-level checks before database writes. Keep authorization tests for owner, member, unrelated user and admin roles. Validate status/priority values at schema level and keep request validation explicit.
