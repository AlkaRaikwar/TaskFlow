# authController.js — Authentication business logic

**Source:** [authController.js](authController.js)

## Exports and endpoints
| Function | Route | Behavior |
|---|---|---|
| `register` | POST `/api/auth/register` | Validate name/email/password, hash password, create account, issue token |
| `login` | POST `/api/auth/login` | Normalize email, compare password hash, issue token |
| `getCurrentUser` | GET `/api/auth/me` | Return safe profile for authenticated request |

## Registration / login sequence
```mermaid
flowchart TD
 A[Request body] --> B[Normalize and validate]
 B --> C{Valid?}
 C -- No --> D[400]
 C -- Yes --> E[Find account / hash password]
 E --> F[Create or compare password]
 F --> G[Sign 7-day JWT]
 G --> H[Return token + public user]
```

## Dependencies
bcryptjs hashes and compares passwords; jsonwebtoken signs tokens; User model persists and retrieves accounts.

## Bug fixes / hardening
- Email is trimmed and lowercased consistently.
- Email syntax and password length (8–128) are validated.
- Duplicate registration race conditions map Mongo duplicate-key error to 409.
- Responses use `publicUser`, never returning the password hash.
- **SV-013:** `getCurrentUser` supports restoring a browser session after refresh.

## Notes
The frontend stores the returned token and sends it as a Bearer token. Keep token lifetime and frontend persistence decisions aligned. Rate limiting is applied in authRoutes, not inside these controller functions.
