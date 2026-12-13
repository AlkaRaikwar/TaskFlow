# TaskFlow Security Report

Implemented remediations: CORS allowlist (SV-001); owner/admin checks for project mutations (SV-005); project-scoped task reads/mutations and comment access (SV-006, SV-009); explicit update field allowlists (SV-007); project/assignee membership validation (SV-008); per-IP auth throttling (SV-012); required environment checks and generic server errors; destructive seed opt-in and training/test DB guard.

Verification limits: Static review and middleware tests only. No live penetration test, cross-account MongoDB API test, browser CORS test, or production test was run. This is not a penetration-test certification.

Deployment recommendations: Use HTTPS and a strong random JWT_SECRET. Use a shared rate-limit store when scaling. Review reverse-proxy trust settings before relying on req.ip. Never commit .env or credentials.
