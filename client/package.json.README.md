# client/package.json — Frontend scripts and dependencies

**Source:** [package.json](package.json)

## Purpose
Declares the React/Vite frontend package, development/build scripts and dependencies.

## Main tools
React and ReactDOM render the interface; React Router handles client-side navigation; Axios makes HTTP requests; Vite and the React plugin provide local development and production bundling.

## Typical commands
Run `npm install` once, `npm run dev` for local development, and `npm run build` to create a production bundle (script names are defined in this package file).

## Verification
The earlier audit's client dependency installation timed out; a successful production build was not established by that test run.
