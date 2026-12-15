# Security and middleware

## Middleware placement
| Middleware | Location | Status |
|---|---|---|
| express.json() | Auth before JSON routes | Required; verify actual placement |
| express-rate-limit | Auth before login controller | Reported tested, exact limit 5 or 10 not confirmed |
| Input validation | Auth signup/login before expensive work | Basic checks shared; stronger validation proposed |
| Service caller authentication | Auth before application-scoped operations | Proposed |
| Concurrency limiter | Auth before expensive operations | Proposed |
| JWT authentication | PG protected routes | Proposed design; source not verified |
| Role authorization | PG after authentication | Proposed design |
| cookie-parser and CORS | PG before routes | Proposed for cookie-based integration |

Example route order: parse bounded JSON, authenticate service caller, validate input, apply relevant rate limits, bound expensive operations, execute controller. Apply coarse abuse protection early at ingress. Exact current middleware order is not available.

Rate limit: reported first allowed requests succeed, excess rejected. Earlier example was 10 per 15 minutes; confirm actual window. Default IP-based limiter at Auth may see only PG backend IP. Apply client IP limits at PG and authenticated application/account limits at Auth. Configure trusted proxies carefully. Use shared Redis counters for multiple replicas.

## Security requirements
Hash passwords with bcrypt; never store plaintext or log hashes. Enforce password length in bytes and secure policy. Use TLS, secret management, least-privilege DB accounts, service identity, application isolation and generic login errors. Never trust public role or application claims. Verify JWT signature, allowed algorithm, expiry, issuer and audience; authorize business actions locally. Prefer asymmetric signing and short-lived access tokens. Refresh rotation, revocation, audit logging, CSRF and key rotation remain production requirements. Do not disable rate limiting outside isolated performance tests.
