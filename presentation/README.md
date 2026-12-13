# TaskFlow — Visual Audit Presentation

This folder contains the presentation companion for the TaskFlow repository.

## Files
- [Visual Audit PPTX](TaskFlow_Visual_Audit.pptx) — editable slide deck (add this binary file to this folder).
- [Visual Audit PDF](TaskFlow_Visual_Audit.pdf) — shareable presentation export (add this binary file to this folder).

## What the deck covers
1. Project overview and technology stack
2. Repository structure
3. Frontend execution flow
4. Backend request lifecycle
5. API route groups
6. Data model relationships
7. Security controls and SV-001 to SV-014 remediation map
8. Verification status and remaining limitations
9. Suggested live-demo walkthrough

## Evidence and verification boundary
Prepared from the repository documentation, including `README.md`, `client/README.md`, `server/README.md`, `docs/FULL_CODEBASE_AUDIT.md`, and `docs/RECTIFICATION_REPORT.md`.

The repository records four dependency-free middleware tests passing and server JavaScript syntax checks passing. Client production build, MongoDB integration, browser workflow, CORS preflight, and live cross-account authorization checks remain pending. This deck does not claim those pending checks passed.

## Add the generated files
Upload the two generated files into this `presentation/` folder using GitHub's **Add file → Upload files**, then commit the changes. Keep secrets and local `.env` files out of the repository.
