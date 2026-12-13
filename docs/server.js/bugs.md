# Server.js — Bug Locations and Impact

This report transcribes the supplied visual audit screenshots. Severity and status labels are preserved from those screenshots; proposed fixes are recommendations, not proof that the fixes have been applied.

## Bug location and impact visualisation

### SV-001 — CORS configuration

**Severity:** High  
**Category:** Security

**Problematic configuration shown**
```js
app.use(cors({
  origin: true,
  credentials: true
}));
```

**Direct impact:** `server/src/server.js` — CORS configuration.  
**Affected communication:** `client/src/api.js` — browser API requests.  
**Root cause:** Request origin is not restricted to the intended client origin.  
**Proposed fix:** Use an explicit `CLIENT_URL` allowlist.  
**Verification:** Test allowed origin, disallowed origin, and preflight requests.  
**Audit status:** Configuration weakness confirmed; practical exploitability requires follow-up.

### SV-002 — Async error forwarding

**Severity:** High  
**Category:** Bug

**Problem:** Express 4.19.2 does not automatically forward rejected async handler promises to `next(error)`.

**Direct impact:** `server/src/server.js` — central error handler.  
**Indirect impact:** `controllers/` → `routes/` → API response.  
**Root cause:** Async handlers lack consistent promise-rejection forwarding.  
**Proposed fix:** Add a reusable async wrapper with `.catch(next)`, or use try/catch with `next(error)`.  
**Verification:** Force a controlled async failure in a local test and check for the central JSON error response.  
**Audit status:** Framework handling gap confirmed.

### SV-003 — Missing JSON 404

**Severity:** Medium  
**Category:** Bug

**Problem:** No custom not-found middleware after registered routes.

**Direct impact:** `server.js` → unmatched API paths.  
**Indirect impact:** API clients → inconsistent 404 response format.  
**Proposed fix:** Register JSON 404 middleware after routes and before the error handler.  
**Verification:** Request `/api/not-a-real-route`; verify a JSON 404 response.  
**Audit status:** Missing handler confirmed.

### SV-004 — Environment validation

**Severity:** Medium  
**Category:** Bug

**Problem:** Required environment values are not explicitly validated before connection.

**Code shown**
```js
mongoose.connect(process.env.MONGO_URI)
```

**Direct impact:** `server.js` → `server/.env.example`.  
**Indirect impact:** Backend startup → MongoDB connection.  
**Proposed fix:** Validate required environment variables before connecting.  
**Verification:** Start locally with `MONGO_URI` present and absent.  
**Audit status:** Missing validation confirmed.

## Eight-point audit scorecard

| # | Area | Screenshot status |
|---|---|---|
| 1 | Imports & Exports | No issue found |
| 2 | Functions & Logic | Improvement needed |
| 3 | File Interconnectivity | Connected |
| 4 | API Request–Response | Improvement needed |
| 5 | Authentication | Further audit needed |
| 6 | Database Operations | Improvement needed |
| 7 | Validation & Errors | Issues found |
| 8 | Frontend UI & State | Outside scope |

## Verification dashboard

The screenshot marks these checks as **Pending**:

| ID | Required verification |
|---|---|
| SV-001 | CORS allowlist and preflight testing |
| SV-002 | Async error forwarding test |
| SV-003 | Unknown API path returns JSON 404 |
| SV-004 | Missing `MONGO_URI` startup test |

## Student submission checklist

- [ ] Updated source code
- [ ] Architecture understanding report
- [ ] Bug investigation report
- [ ] Missing features report
- [ ] Security vulnerability report
- [ ] Performance analysis report
- [ ] Rectification report
- [ ] Test cases and execution evidence
- [ ] AI interaction / prompt log
- [ ] Final summary and demo

**Secret handling:** Keep `.env` and real secrets out of the submission.

## Remaining visual evidence

![Bug locations and impact — SV-001 and SV-002/SV-003](./images/03-bug-impact-sv001-sv003.webp)

![SV-004 environment validation and scorecard](./images/04-sv004-scorecard.webp)

![Verification dashboard and student checklist](./images/05-verification-checklist.webp)
