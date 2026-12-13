# errorHandler.js — API fallback and error serialization

**Source:** [errorHandler.js](errorHandler.js)

## Exports
- `notFound`: returns a JSON 404 for requests that do not match mounted routes.
- `errorHandler`: logs the server-side error and returns a consistent JSON response.

## Middleware order
```mermaid
flowchart TD
 A[Mounted API routes] --> B[notFound]
 B --> C[errorHandler]
 C --> D[JSON response]
```

## Response policy
- 404: `{ message: "Route not found: METHOD URL" }`
- 4xx with an integer `statusCode`: exposes the supplied client-safe message.
- 5xx: returns the generic `Internal server error` message, avoiding internal details in the response.

## Bug fix SV-003
Unknown endpoints now return JSON rather than Express's default HTML response.

## Security / maintenance
Do not attach secrets or raw database errors to `statusCode` messages. Keep this middleware last, after all route mounts and `notFound`. Production logging should use a structured logger with request IDs and appropriate redaction.
