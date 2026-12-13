# TaskFlow — Codebase Detective Challenge

Student project | MERN | Local training only

## Safety notice
This project is for local training. Never deploy publicly or connect production data. Use dummy data and a disposable local MongoDB database. Never commit real credentials or local .env files.

## Stack
- Client: React, Vite, Axios
- Server: Node.js, Express, Mongoose
- Database: MongoDB

## Setup
Backend:
    cd server
    cp .env.example .env
    npm install
Set ALLOW_DESTRUCTIVE_SEED=true only in a disposable training DB .env, then:
    npm run seed
    npm run dev

The seed script refuses to run unless explicitly enabled and the MongoDB URI identifies a TaskFlow training/test database. It deletes existing records in that database; never point it at valuable data.

Frontend:
    cd client
    npm install
    npm run dev

Vite proxies /api to localhost:5000 by default. Set VITE_API_BASE_URL for a different deployment.

## Demo accounts
admin@taskflow.local / Admin123!, member@taskflow.local / Member123!, member2@taskflow.local / Member123!. Training only.

## Commands
Backend: npm run dev, npm run seed, npm test
Frontend: npm run dev, npm run build

## Reports
See docs/ARCHITECTURE_REPORT.md, docs/FULL_CODEBASE_AUDIT.md, docs/RECTIFICATION_REPORT.md, docs/SECURITY_REPORT.md, docs/PERFORMANCE_REPORT.md, docs/MISSING_FEATURES_REPORT.md, docs/TEST_EVIDENCE.md.

Understand and review every change. Runtime MongoDB/browser/security tests and a final demo are still required.
