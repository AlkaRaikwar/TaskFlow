# core.test.js — Middleware unit tests

**Source:** [core.test.js](core.test.js)

## Test coverage
1. asyncHandler forwards rejected Promises to next.
2. notFound emits JSON 404 and includes request method/path.
3. errorHandler hides internal 5xx messages.
4. authRateLimit permits ten attempts and rejects the eleventh with 429 + Retry-After.

## Test approach
Uses Node's built-in `node:test` and `node:assert/strict`. Response objects are lightweight mocks, so these tests do not require MongoDB or a running Express server.

## Run
From the server directory: `npm test`.

## Coverage boundary
These are middleware unit tests, not end-to-end tests. They do not prove project/task authorization across multiple real users, database cleanup, JWT integration, CORS preflight behavior, or browser session restoration.
