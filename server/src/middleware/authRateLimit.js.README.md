# authRateLimit.js — Authentication request throttling

**Source:** [authRateLimit.js](authRateLimit.js)

## Purpose
Limits repeated authentication requests from one client IP to 10 attempts per 15-minute window.

## Flow
```mermaid
flowchart TD
 A[Read client IP] --> B[Prune expired buckets]
 B --> C{Window missing/expired?}
 C -- Yes --> D[Create bucket count=1]
 C -- No --> E[Increment count]
 E --> F{Count > 10?}
 F -- No --> G[next]
 F -- Yes --> H[429 + Retry-After]
```

## Integration
Mounted on `POST /api/auth/register` and `POST /api/auth/login` before the async controller wrapper.

## Bug fix SV-012
Added per-IP throttling, expired bucket cleanup, a map-size safety cap, and Retry-After response metadata.

## Limitation / production recommendation
The Map is process-local: it resets on restart and is not shared across multiple server instances. For a horizontally scaled deployment, use a shared Redis-backed limiter and configure Express proxy trust deliberately so client IP values cannot be spoofed.
