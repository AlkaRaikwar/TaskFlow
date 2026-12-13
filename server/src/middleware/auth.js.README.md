# auth.js — Authentication and role middleware

**Source:** [auth.js](auth.js)

## Exports
- `protect(req,res,next)`: validates Bearer JWT, loads the current user from MongoDB, and attaches it as `req.user`.
- `adminOnly(req,res,next)`: permits only a loaded user whose role is `admin`.

## Request path
```mermaid
flowchart TD
 A[Authorization header] --> B{Bearer token present?}
 B -- No --> C[401]
 B -- Yes --> D[jwt.verify]
 D -- Invalid / expired --> C
 D -- Valid --> E[User.findById]
 E -- Missing user --> C
 E -- Found --> F[req.user = user]
 F --> G[next]
```

## Dependencies
jsonwebtoken verifies signature/expiry; User model resolves the account so deleted users cannot keep using an otherwise valid token.

## Security behavior
- Requires the exact Bearer scheme.
- JWT parsing/expiry errors return 401.
- Database or unexpected service errors are forwarded to the central error handler rather than mislabeled as invalid credentials.
- Admin-only checks safely reject missing users with 403.

## Bug fix
The previous authorization flow needed strict scheme validation and separation of token errors from database failures. Current code implements both; it also checks that the user still exists.

## Important limitation
JWT role is included in the token, but authorization uses the database-loaded `req.user` role. Keep protected routes behind `protect`.
