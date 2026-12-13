# App.jsx — TaskFlow React application

**Source:** [App.jsx](App.jsx)

## Purpose
Contains the login view, dashboard/task/project UI, top navigation, session restoration and client-side route handling.

## Component structure
```mermaid
flowchart TD
 A[App] --> B[Restore token via GET /auth/me]
 B --> C{Authenticated?}
 C -- No --> D[Login]
 C -- Yes --> E[Dashboard]
 E --> F[Load stats + tasks + projects]
 E --> G[Create / complete / delete task]
 E --> H[Search visible tasks]
 A --> I[Logout clears token]
```

## API dependencies
Uses `api.js` for axios requests. Login calls `POST /auth/login`; session restoration calls `GET /auth/me`; Dashboard loads `/dashboard`, `/tasks`, `/projects`; task actions use POST/PUT/DELETE `/tasks`.

## State ownership
- App owns current user and auth-loading state.
- Login owns email/password/error state.
- Dashboard owns summary, task/project collections, task form, search and request error state.

## Fix SV-013
On page refresh, App checks for a stored token and requests `/auth/me`. Invalid tokens are removed; valid tokens restore the user. A loading state prevents showing the login page while restoration is pending.

## UX / validation notes
Email and password use browser autocomplete hints. Add Task is disabled if there is no selected project. API failures surface a readable server message where available.

## Maintenance
Keep API endpoint paths aligned with server route modules. For larger UI growth, split Login and Dashboard into separate components/files and add component/integration tests.
