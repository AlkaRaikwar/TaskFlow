# server/package.json — Backend scripts and dependencies

**Source:** [package.json](package.json)

## Scripts
| Script | Command | Purpose |
|---|---|---|
| dev | nodemon src/server.js | Restart backend on source changes |
| start | node src/server.js | Start backend normally |
| seed | node src/seed.js | Run guarded training seeder |
| test | node --test | Run Node built-in test suite |

## Runtime dependencies
Express 4 handles HTTP; Mongoose connects MongoDB; cors configures origin policy; dotenv loads environment; jsonwebtoken handles JWT; bcryptjs hashes and compares passwords.

## Development dependency
nodemon watches files and restarts the development server.

## Compatibility note
Express 4 is why route handlers use the local asyncHandler wrapper. Re-evaluate that wrapper if upgrading major Express versions.
