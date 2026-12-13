# User.js — User schema

**Source:** [User.js](User.js)

## Purpose
Defines persisted user identity, login credentials and role.

## Fields
| Field | Type / rule | Purpose |
|---|---|---|
| name | String, required, trimmed | Display name |
| email | String, required, unique, lowercase, trimmed | Login identifier |
| password | String, required | bcrypt hash, never plaintext |
| role | enum admin/member, default member | Authorization role |

Timestamps add createdAt/updatedAt.

## Used by
authController creates and looks up users; auth middleware loads the current user by JWT subject; Project and Task reference User documents.

## Security notes
Never serialize the password field in API responses. The auth controller uses a safe public-user projection. Email normalization at schema level complements controller validation.

## Index behavior
The unique email constraint creates a uniqueness index. Duplicate-key errors during concurrent registration are handled by authController as HTTP 409.
