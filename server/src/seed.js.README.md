# seed.js — Training database seeder

**Source:** [seed.js](seed.js)

## Purpose
Creates a small demo dataset: admin/member users, two projects, four tasks, and two comments.

## Data flow
```mermaid
flowchart TD
 A[Check opt-in flag] --> B[Check TaskFlow training/test URI]
 B --> C[Check JWT_SECRET]
 C --> D[Connect MongoDB]
 D --> E[Delete existing User/Project/Task/Comment data]
 E --> F[Create demo users with hashed passwords]
 F --> G[Create projects]
 G --> H[Create tasks + comments]
 H --> I[Disconnect in finally]
```

## Dependencies
Mongoose connects and writes; dotenv loads configuration; bcryptjs hashes the seeded demo passwords; User, Project, Task and Comment models define persisted records.

## Safety guard
This script is destructive. It requires `ALLOW_DESTRUCTIVE_SEED=true` and a Mongo URI containing both TaskFlow and training/test identifiers. It also requires JWT_SECRET. Never point it at production or a database containing real user data.

## Known behavior
The seeder deletes all records in the four collections before recreating fixtures. It is intended only for a disposable training database. Demo credentials are for local training only and must never be reused in production.

## Reliability note
The database disconnect runs in a `finally` block, including when seeding fails after connection.
