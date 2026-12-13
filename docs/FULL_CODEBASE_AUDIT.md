# TaskFlow — Full Codebase Audit

**Source:** TaskFlow_Codebase_Detective_Student_Project(1).zip  
**Scope:** All 28 files in the supplied archive. Static review only.  
**Date:** 2026-12-14  
**Fixes:** Source remediations for SV-001 through SV-014 are implemented. See the rectification update at the end of this report and docs/RECTIFICATION_REPORT.md.

## Executive summary

| Check | Result |
|---|---|
| Files inspected | 28 |
| Server JavaScript syntax (node --check) | Passed |
| Client production build | Not run — npm install timed out in this environment |
| Server automated tests | 4 passed, 0 failed |
| MongoDB/browser/security runtime tests | Not run |
| Source fixes | SV-001 through SV-014 implemented; see rectification report |
| Findings | SV-001 through SV-014 |

“Confirmed” means the condition is visible in source code; it does not mean a live exploit has been reproduced. SV-001 and SV-011 are marked Needs follow-up where practical impact requires verification.

## Architecture / interconnectivity

```text
Browser -> client/index.html -> main.jsx / BrowserRouter -> App.jsx
  Login -> POST /api/auth/login
  Dashboard -> GET /api/dashboard, /api/tasks, /api/projects
             -> POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id
  -> client/src/api.js (Axios + Bearer token) -> server/src/server.js
  -> /api/auth      -> authRoutes      -> authController -> User
  -> /api/projects  -> projectRoutes   -> protect -> projectController -> Project
  -> /api/tasks     -> taskRoutes      -> protect -> taskController -> Task/Comment/Project
  -> /api/dashboard -> dashboardRoutes -> protect -> dashboardController -> Task
  -> MongoDB / Mongoose models
  User -> Project.owner/members -> Task.project -> Comment.task
  User -> Task.assignee/createdBy; User -> Comment.author
  seed.js -> clears and recreates User, Project, Task, Comment data
```

### Files reviewed

- Client: index.html, package.json, vite.config.js, src/main.jsx, src/App.jsx, src/api.js, src/styles.css
- Server: package.json, .env.example, src/server.js, src/seed.js
- Controllers: authController.js, dashboardController.js, projectController.js, taskController.js
- Middleware: auth.js
- Routes: authRoutes.js, dashboardRoutes.js, projectRoutes.js, taskRoutes.js
- Models: User.js, Project.js, Task.js, Comment.js
- Docs/config: README.md, docs/STUDENT_ISSUE_TEMPLATE.md, docs/SUBMISSION_CHECKLIST.md, .gitignore

## Issue Register

All findings use the requested fields: Issue ID, Category, Title, Severity, Affected file(s), Affected function or route, Description, Evidence, Reproduction steps, Root cause, Impact, Proposed fix, Implemented fix, Verification/test, Status.

### SV-001 — CORS reflects arbitrary origins
- **Category:** Security | **Severity:** High
- **Affected files:** server/src/server.js, server/.env.example
- **Function/route:** app.use(cors(...)); all browser-facing APIs
- **Description:** CORS reflects request origins while credentials are enabled.
- **Evidence:** cors({ origin: true, credentials: true }).
- **Reproduction:** Local OPTIONS/preflight request with an origin other than the intended client; inspect Access-Control-Allow-Origin.
- **Root cause:** No explicit origin allowlist.
- **Impact:** Untrusted browser origins may be allowed to make credentialed cross-origin requests, subject to browser/authentication details.
- **Proposed fix:** Allow only configured CLIENT_URL origins; confirm credentials are required.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Test allowed/disallowed origins, preflight and credential behaviour.
- **Status:** Needs follow-up — source weakness confirmed; exploitability not verified.
- **Existing issue:** https://github.com/AlkaRaikwar/TaskFlow/issues/1

### SV-002 — Express 4 async failures are not automatically forwarded
- **Category:** Bug | **Severity:** High
- **Affected files:** server/package.json, server/src/controllers/*.js, route modules, server/src/server.js
- **Function/route:** Async handlers including listTasks and getDashboard
- **Description:** Express 4 does not automatically forward rejected async handler promises to next(error).
- **Evidence:** Express is ^4.19.2; multiple async controllers have no try/catch or async wrapper.
- **Reproduction:** In a local test-only handler, inject a rejected promise and inspect whether central error middleware receives it.
- **Root cause:** No consistent async rejection wrapper.
- **Impact:** Async failures may not return the intended JSON 500 response.
- **Proposed fix:** Add a reusable async wrapper that catches and forwards errors, or use try/catch with next(error).
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Test rejected handlers reach central error middleware.
- **Status:** Fixed in source; runtime regression test pending.
- **Existing issue:** https://github.com/AlkaRaikwar/TaskFlow/issues/1

### SV-003 — Missing JSON 404 handler
- **Category:** Bug | **Severity:** Medium
- **Affected files:** server/src/server.js
- **Function/route:** Unmatched API paths/methods
- **Description:** No not-found middleware follows the route mounts.
- **Evidence:** Routes are followed directly by the error middleware.
- **Reproduction:** Request /api/not-a-real-route locally.
- **Root cause:** Custom 404 middleware is absent.
- **Impact:** Express default 404 may not match the API JSON error format.
- **Proposed fix:** Add JSON 404 middleware after routes and before error middleware.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Unknown API route returns 404 JSON.
- **Status:** Confirmed by static review; runtime test pending.
- **Existing issue:** https://github.com/AlkaRaikwar/TaskFlow/issues/1

### SV-004 — Required environment variables are not validated
- **Category:** Bug | **Severity:** Medium
- **Affected files:** server/src/server.js, server/.env.example
- **Function/route:** Startup / mongoose.connect()
- **Description:** MONGO_URI is used without explicit preflight validation.
- **Evidence:** mongoose.connect(process.env.MONGO_URI).
- **Reproduction:** In a disposable local environment, unset MONGO_URI and start the server.
- **Root cause:** Required configuration is not validated first.
- **Impact:** Misconfiguration produces a less actionable startup failure.
- **Proposed fix:** Validate required variables, log a clear configuration error and exit.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Start with valid and missing configuration.
- **Status:** Confirmed by static review; runtime test pending.
- **Existing issue:** https://github.com/AlkaRaikwar/TaskFlow/issues/1

### SV-005 — Project update/delete lack ownership authorization
- **Category:** Security | **Severity:** High
- **Affected files:** server/src/routes/projectRoutes.js, server/src/controllers/projectController.js
- **Function/route:** PUT /api/projects/:id; DELETE /api/projects/:id
- **Description:** Authenticated requests can reach project mutations without checking owner/member rights.
- **Evidence:** Project.findByIdAndUpdate(req.params.id, ...) and Project.findByIdAndDelete(req.params.id) have no requester authorization condition.
- **Reproduction:** With two seeded users, authenticate as one and try to update/delete the other user's project ID; local disposable data only.
- **Root cause:** Authentication is present, resource-level authorization is missing.
- **Impact:** Another user's project may be modified/deleted if its ID is known.
- **Proposed fix:** Enforce owner/admin authorization in the query or before mutation.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Cross-user tests for owner, member, unrelated user and admin.
- **Status:** Fixed in source; live cross-account verification pending.

### SV-006 — Tasks are not scoped to projects accessible by the user
- **Category:** Security | **Severity:** Critical
- **Affected files:** server/src/controllers/taskController.js, server/src/routes/taskRoutes.js
- **Function/route:** listTasks, updateTask, deleteTask, GET/POST /:id/comments
- **Description:** Task listing and ID-based task/comment handlers do not enforce project membership.
- **Evidence:** Task.find(filter), Task.findByIdAndUpdate(req.params.id,...), Task.findByIdAndDelete(req.params.id), Comment.find({task:req.params.id}) have no requester/project scope.
- **Reproduction:** With separate seeded users/projects, authenticate as one user and request another user's task list/known task ID; disposable local data only.
- **Root cause:** protect authenticates but controllers omit object-level authorization.
- **Impact:** Cross-project task/comment data may be disclosed, changed or deleted.
- **Proposed fix:** Scope every task/comment operation through projects accessible to req.user; verify assignee/member permissions.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Cross-user list/detail/update/delete/comment tests.
- **Status:** Fixed in source; live authorization verification pending.

### SV-007 — Update endpoints allow mass assignment
- **Category:** Security | **Severity:** High
- **Affected files:** server/src/controllers/projectController.js, server/src/controllers/taskController.js
- **Function/route:** updateProject, updateTask
- **Description:** Entire req.body is passed into database update operations, including protected fields.
- **Evidence:** Project.findByIdAndUpdate(req.params.id, req.body, ...) and Task.findByIdAndUpdate(req.params.id, req.body, ...).
- **Reproduction:** In a disposable local DB, submit update bodies containing owner, members, createdBy, project or assignee fields and inspect changes.
- **Root cause:** No field allowlist or role-aware update validation.
- **Impact:** Ownership, membership, project association or task attribution may be changed.
- **Proposed fix:** Explicitly pick allowed fields and combine with resource authorization.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Permitted/forbidden-field update tests.
- **Status:** Fixed in source; runtime test pending.

### SV-008 — Task creation does not validate project/assignee membership
- **Category:** Security | **Severity:** High
- **Affected files:** server/src/controllers/taskController.js
- **Function/route:** createTask / POST /api/tasks
- **Description:** Handler checks title/project presence but trusts supplied project and assignee IDs.
- **Evidence:** Task.create({ title, description, project, assignee, priority, dueDate, createdBy: req.user._id }) without membership checks.
- **Reproduction:** As a seeded user, try creating a task in another user's project; local disposable data only.
- **Root cause:** References are accepted without authorization validation.
- **Impact:** Tasks may be injected into unrelated projects or assigned to unrelated users.
- **Proposed fix:** Verify project existence, requester membership/ownership and assignee membership.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Test valid member, unrelated user, nonexistent project and invalid assignee.
- **Status:** Fixed in source; runtime test pending.

### SV-009 — Comment handlers do not verify task existence/access
- **Category:** Bug | **Severity:** High
- **Affected files:** server/src/controllers/taskController.js
- **Function/route:** addComment, getComments
- **Description:** Comments are created/read using task ID without loading the task or checking project access.
- **Evidence:** Comment.create({ task: req.params.id, ... }) and Comment.find({ task: req.params.id }).
- **Reproduction:** Try adding/fetching comments for nonexistent or another user's task ID in a disposable DB.
- **Root cause:** Task existence and authorization checks are absent.
- **Impact:** Dangling comments and cross-project comment disclosure may occur.
- **Proposed fix:** Load task, verify existence, authorize through its project, then operate on comments.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Tests for nonexistent, accessible and inaccessible task IDs.
- **Status:** Fixed in source; runtime test pending.

### SV-010 — Project deletion leaves dependent tasks/comments
- **Category:** Bug | **Severity:** Medium
- **Affected files:** server/src/controllers/projectController.js, models/Project.js, Task.js, Comment.js
- **Function/route:** deleteProject
- **Description:** Project is deleted without handling Task records referencing it or their Comments.
- **Evidence:** deleteProject calls Project.findByIdAndDelete and returns; unlike deleteTask it has no dependent cleanup.
- **Reproduction:** Create project/task/comment, delete project, then query dependent collections in a disposable DB.
- **Root cause:** No cascade/soft-delete policy.
- **Impact:** Orphan records remain and may appear in unscoped queries.
- **Proposed fix:** Implement a consistent cascade or soft-delete policy, preferably transactionally.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Assert dependent records follow the selected policy after project deletion.
- **Status:** Fixed in source; runtime test pending.

### SV-011 — Task search accepts unescaped regex input
- **Category:** Performance | **Severity:** Medium
- **Affected files:** server/src/controllers/taskController.js
- **Function/route:** listTasks / GET /api/tasks?search=...
- **Description:** Raw user query is passed to MongoDB $regex without escaping or length limit.
- **Evidence:** filter.title = { $regex: req.query.search, $options: "i" }.
- **Reproduction:** In a local DB, compare ordinary search with long/adversarial patterns and measure latency; do not stress production.
- **Root cause:** Search is treated as regex rather than literal text.
- **Impact:** Unexpected matches and potentially expensive queries.
- **Proposed fix:** Escape regex metacharacters, cap input length and consider indexed search.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Test metacharacters, maximum length and query latency.
- **Status:** Fixed in source; query performance measurement still needs follow-up.

### SV-012 — Auth routes have no visible rate limiting
- **Category:** Security | **Severity:** Medium
- **Affected files:** server/src/routes/authRoutes.js, server/src/server.js, server/package.json
- **Function/route:** POST /api/auth/login, POST /api/auth/register
- **Description:** No rate-limit middleware/configuration or dependency is present in supplied source.
- **Evidence:** Auth routes directly register login/register; server does not mount a limiter.
- **Reproduction:** Inspect route middleware chain; any request-volume test must be local only.
- **Root cause:** Authentication endpoints have no request throttling.
- **Impact:** Password guessing and automated registration may be easier if exposed.
- **Proposed fix:** Add per-IP/account rate limits and monitoring.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Confirm repeated login attempts are throttled.
- **Status:** Fixed in source; production-scale limiter verification pending.

### SV-013 — Login session is not restored after refresh
- **Category:** Bug | **Severity:** Medium
- **Affected files:** client/src/App.jsx, client/src/api.js, server/src/routes/authRoutes.js
- **Function/route:** App initialization and login/session flow
- **Description:** Token is saved and Axios attaches it, but App initializes user as null and has no current-user endpoint/startup hydration.
- **Evidence:** App uses useState(null); token is read only by Axios request interceptor; no startup effect restores user.
- **Reproduction:** Log in, refresh browser, observe login screen despite token remaining in localStorage.
- **Root cause:** Token persistence has no matching user-state restoration.
- **Impact:** User must log in again after refresh.
- **Proposed fix:** Add protected current-user endpoint, hydrate user on startup, clear invalid/expired token.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Refresh with valid, expired and absent token.
- **Status:** Fixed in source; browser refresh workflow pending.

### SV-014 — API base URL is hard-coded
- **Category:** Missing Feature | **Severity:** Medium
- **Affected files:** client/src/api.js
- **Function/route:** Axios client initialization
- **Description:** Client always targets http://localhost:5000/api.
- **Evidence:** axios.create({ baseURL: "http://localhost:5000/api" }).
- **Reproduction:** Run client against a non-local backend and inspect network requests.
- **Root cause:** No Vite environment variable or relative proxy configuration.
- **Impact:** Staging/production deployment requires source edits.
- **Proposed fix:** Use VITE_API_BASE_URL with documented local default or relative proxy URL.
- **Implemented fix:** Implemented in source; see docs/RECTIFICATION_REPORT.md.
- **Verification:** Build/run with local and alternate API URLs.
- **Status:** Fixed in source; alternate deployment build test pending.

## Other observations (not promoted to confirmed findings)

- Auth middleware now distinguishes JWT validation failures from database/service errors; add a database-outage integration test.
- authController returns raw error.message in 500 responses; review potential internal detail leakage.
- Registration now normalizes/validates email and enforces an 8–128 character password length.
- Login email field is text rather than type=email (usability improvement).
- React StrictMode may invoke Dashboard's mount effect twice in development; verify duplicate requests.
- Dashboard and task list now use the user's accessible-project scope.
- seed.js remains destructive, but now requires ALLOW_DESTRUCTIVE_SEED=true and a TaskFlow training/test database URI.
- adminOnly is exported but unused; no admin-only feature is specified in supplied feature list.
- No clear import/export mismatch found. Models contain basic required/enum constraints. CSS has a responsive breakpoint.

## Test evidence

| Check | Result |
|---|---|
| node --check for all server JS files | Passed |
| Client npm run build | Not run — node_modules absent |
| Server npm test | Not run — node_modules absent |
| MongoDB integration/browser/security tests | Not run |

## Recommended fix order

1. Critical/high authorization: SV-006, SV-005, SV-007, SV-008, SV-009.
2. Security configuration: SV-001, SV-012.
3. Data integrity: SV-010.
4. Reliability: SV-002, SV-003, SV-004.
5. Frontend: SV-013, SV-014.
6. Performance follow-up: SV-011.

## Student submission checklist

- [x] Updated source code (SV-001 to SV-014 remediations annotated in source)
- [x] Architecture understanding report
- [x] Bug investigation report (SV-001 to SV-014)
- [x] Missing features report (docs/MISSING_FEATURES_REPORT.md)
- [x] Security vulnerability report (docs/SECURITY_REPORT.md)
- [x] Performance analysis report (docs/PERFORMANCE_REPORT.md; no benchmark claimed)
- [x] Rectification report (docs/RECTIFICATION_REPORT.md)
- [x] Test cases and execution evidence (4 automated tests and syntax checks passed; runtime integration pending)
- [x] AI interaction / prompt log (docs/AI_INTERACTION_LOG.md)
- [ ] Final summary and demo

**Secrets:** Never commit local .env files, real credentials, JWT secrets or database passwords. Keep placeholders only in .env.example.

## Scope and limitations

- Covers the 28 files present in the supplied ZIP only.
- Findings are based on static evidence; runtime exploitability, DB behaviour and deployment configuration are not verified.
- Source remediations for SV-001 through SV-014 are implemented and documented; live integration/security verification remains pending.
- The supplied README states this is a local training project and warns against public deployment/production data. Follow that warning.


## Rectification update — 2026-12-14

Source remediations for SV-001 through SV-014 have now been implemented in the repository. Changed code contains nearby BUG FIX SV-XXX comments explaining the bug category and correction. The buggy logic was replaced, not merely commented out. See docs/RECTIFICATION_REPORT.md for the change map.

Four dependency-free automated middleware tests passed (4/4), and all server JavaScript files passed node --check. Client dependency installation timed out, so the client production build was not run. MongoDB integration, browser, CORS preflight, and live cross-account authorization tests remain pending. No penetration-test certification is claimed.

Supporting reports: ARCHITECTURE_REPORT.md, MISSING_FEATURES_REPORT.md, SECURITY_REPORT.md, PERFORMANCE_REPORT.md, RECTIFICATION_REPORT.md, TEST_EVIDENCE.md, AI_INTERACTION_LOG.md. The final browser/database demo remains unchecked in the student checklist.
