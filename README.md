# TaskFlow — Codebase Detective Challenge

Student project | MERN | Local training only

## Safety notice
This project is for local training. Never deploy publicly or connect production data. Use dummy data and a disposable local MongoDB database. Never commit real credentials or local .env files.

## Visual documentation
**Start here:** [Open the Visual Codebase Audit Dashboard](docs/visual-audit-dashboard.html)

The visual dashboard shows server execution flow, module dependencies, bug locations and verification status.

### Developer guides
- [Backend developer guide](server/README.md) — backend setup, route map and links to every backend file guide.
- [Frontend developer guide](client/README.md) — client architecture and file guide index.
- [Full codebase audit](docs/FULL_CODEBASE_AUDIT.md) — consolidated findings register and audit evidence.
- [Rectification report](docs/RECTIFICATION_REPORT.md) — source changes mapped to SV-001 through SV-014.

### File-by-file documentation convention
Each source file has a dedicated adjacent guide named `<source-file>.<extension>.README.md`. Example: `server.js.README.md`, `auth.js.README.md`, `taskController.js.README.md`. These explain the individual file's purpose, flow, dependencies, relationships, fixes and maintenance notes. Folder-level indexes link to those guides.

## Stack
- Client: React, Vite, Axios
- Server: Node.js, Express, Mongoose
- Database: MongoDB

## Setup
Backend:
```bash
cd server
cp .env.example .env
npm install
```
Set `ALLOW_DESTRUCTIVE_SEED=true` only in a disposable training DB .env, then:
```bash
npm run seed
npm run dev
```
The seed script refuses to run unless explicitly enabled and the MongoDB URI identifies a TaskFlow training/test database. It deletes existing records in that database; never point it at valuable data.

Frontend:
```bash
cd client
npm install
npm run dev
```
Vite proxies `/api` to localhost:5000 by default. Set `VITE_API_BASE_URL` for a different deployment.

## Demo accounts
admin@taskflow.local / Admin123!, member@taskflow.local / Member123!, member2@taskflow.local / Member123!. Training only.

## Commands
Backend: `npm run dev`, `npm run seed`, `npm test`

Frontend: `npm run dev`, `npm run build`

## Verification boundary
The earlier local verification run passed four backend middleware tests and server JavaScript syntax checks. The frontend production build could not be run because dependency installation timed out. MongoDB integration, browser workflow, multi-user authorization and production security testing remain outstanding.

Understand and review every change. Runtime MongoDB/browser/security tests and a final demo are still required.
