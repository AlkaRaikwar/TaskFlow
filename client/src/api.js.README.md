# api.js — Shared Axios client

**Source:** [api.js](api.js)

## Purpose
Creates one Axios instance used by React components for API calls.

## Request path
```mermaid
flowchart LR
 A[Component api.get/post] --> B[Axios baseURL]
 B --> C[Request interceptor]
 C --> D[Read taskflow_token]
 D --> E[Attach Bearer header if present]
 E --> F[Backend API]
```

## Configuration
Base URL is `import.meta.env.VITE_API_BASE_URL`, falling back to `/api`. The fallback works with the Vite development proxy and same-origin deployment routing.

## Bug fix SV-014
Replaced a hard-coded backend host with an environment-configurable API base. This allows different development/staging/production API hosts without source edits.

## Dependencies
Axios and browser localStorage. The request interceptor adds Authorization only when a token exists.

## Security note
localStorage is accessible to JavaScript running on the origin, so an XSS flaw could expose the token. A production architecture may prefer secure, HttpOnly, SameSite cookies with CSRF protections.
