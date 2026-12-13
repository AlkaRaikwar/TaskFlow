# Test Cases and Execution Evidence

Command: cd server && npm test  
Result: 4 passed, 0 failed using Node.js v22.16.0.

| Test | Result |
|---|---|
| Async wrapper forwards rejected promises | Passed |
| Not-found middleware returns JSON 404 | Passed |
| Error handler hides internal 500 details | Passed |
| Auth limiter allows 10 and throttles 11th | Passed |

Syntax check: find server/src -name '*.js' -print0 | xargs -0 -n1 node --check — passed. node --check client/vite.config.js — passed.

Not run: client build (npm install timed out), MongoDB integration, browser session refresh, live CORS, cross-user authorization. These remain required local verification.
