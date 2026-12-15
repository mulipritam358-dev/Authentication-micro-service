# API reference

Base URL (local): `http://localhost:8080/api/auth-services`. JSON requests use `Content-Type: application/json`. HTTPS and authenticated service callers are required for production.

## POST /user — Signup
Previously shared route and corrected controller contract:
```json
{"applicationId":"PG001","email":"tenant@example.com","password":"ExampleTestPassword123!"}
```
Required: applicationId (registered string), email (string), password (string). Normalize email before querying and inserting. Validate types, email format and password policy; bcrypt has a 72-byte input limit. Role comes from application.defaultRole, never public request input.

Expected 201:
```json
{"message":"User signup successfully","user":{"authUserId":"6756ab123456789012345001","applicationId":"PG001","email":"tenant@example.com","role":"Tenant"}}
```
The earlier controller used 400 for missing/invalid application or fields, 409 for duplicate accounts, 500 for unexpected errors. Verify exact message spelling and current response shape. Never return password hashes.

## POST /login — Login (route to verify)
The earlier example route was `/login`, but testing initially returned 404 and the corrected route was not supplied. Confirm actual route before use.
```json
{"applicationId":"PG001","email":"tenant@example.com","password":"ExampleTestPassword123!"}
```
Proposed 200 contract:
```json
{"message":"Login successful","token":"<signed JWT>"}
```
JWT recommended claims: sub (auth user ID), applicationId, role, iss, aud, iat, exp. Email optional. Verify actual token field and claims with the current login controller. JWTs are signed, not necessarily encrypted.

## Status codes
| Code | Meaning |
|---|---|
| 200 | Login successful |
| 201 | Signup successful |
| 400 | Invalid/missing input or application (signup contract) |
| 401 | Invalid credentials/token (recommended login contract) |
| 403 | Forbidden access (recommended) |
| 404 | Route not found; observed in initial testing |
| 409 | Duplicate signup |
| 429 | Rate limit exceeded; reported working |
| 500 | Unexpected server error |
| 503 | Temporary overload/unavailability (proposed) |

## Future endpoints — not confirmed implemented
Logout, refresh, password reset, token revocation, health/readiness. Do not integrate against these until their contracts are published.
