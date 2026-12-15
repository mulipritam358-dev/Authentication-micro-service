# Architecture

```mermaid
flowchart TD
 F[React frontend] --> P[PG backend :8081]
 P --> A[Auth service :8080]
 A --> D[(Auth DB: applications, users)]
 P --> G[(PG DB: profiles, rooms, beds)]
 E[Other application backend] --> A
```

## Signup
Frontend sends username, mobileNumber, email and password to PG backend. PG validates profile input, attaches its configured applicationId PG001, and calls Auth signup. Auth validates the application, normalizes email, checks duplicates, hashes the password, inserts the credential record and returns authUserId. PG creates its own profile linked by authUserId. Return success only after both steps succeed. Cross-database partial failure recovery remains a production requirement; use idempotency and reconciliation, not blind retries.

## Login
PG sends applicationId, email and password. Auth looks up the application-scoped account, checks account status, compares the password hash and issues a signed JWT. PG verifies the token and retrieves the existing profile using its subject. Profile creation normally occurs during signup. PG can verify subsequent access tokens locally without contacting Auth on every business request. This local verification design is recommended; current implementation has not been inspected.

## Ownership
Auth owns credentials and identity; PG owns profile, rooms, allocations and business permissions. Other applications cannot access PG records merely by using the same authentication service. Application identity must be authenticated separately from the applicationId string.
