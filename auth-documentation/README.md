# OAuth — Centralized Authentication Service

Version: 0.1 documentation draft | 15 December 2026

A reusable Node.js/Express authentication microservice for independent applications. MongoDB stores application registrations and application-scoped credentials; consuming applications own their business profiles. Despite the repository name, this is custom JWT authentication, not a verified OAuth 2.0/OIDC implementation.

## Implementation status
- Reported working: signup, login, PG Management integration, Express rate limiting, successful login requests with limiter disabled locally.
- Previously observed: incorrect login endpoint returned 404; corrected endpoint works. Exact corrected route and current response contract need source verification.
- Proposed or not verified: JWT claim configuration, local token verification, profile schema details, service authentication, native bcrypt migration, pool tuning, Redis, deployment and refresh/revocation.

## Local setup
1. Install Node.js and MongoDB (or use a development MongoDB instance).
2. Run `npm install` in the existing repository.
3. Configure environment variables using `.env.example` as a proposed template; reconcile names with existing configuration.
4. Start MongoDB and register an application as described in the integration guide.
5. Start the service using the repository's actual start script (e.g. `node index.js`).
6. Test signup and login with Postman before connecting another application.

Development addresses: Auth Service `http://localhost:8080`; PG backend `http://localhost:8081`. Never commit `.env`, credentials or private keys.

## Documentation index
- [Architecture](docs/ARCHITECTURE.md)
- [Database design](docs/DATABASE.md)
- [API reference](docs/API_REFERENCE.md)
- [New application integration](docs/INTEGRATION_GUIDE.md)
- [Security and middleware](docs/SECURITY.md)
- [Testing](docs/TESTING.md)
- [Performance](docs/PERFORMANCE.md)
- [Deployment](docs/DEPLOYMENT.md)

## Repository layout (illustrative)
```text
Config/          Database configuration
Controller/      Signup/login handlers
Model/           ApplicationSchema.js, userSchema.js
Middleware/      Rate limiting and security
Routes/          Express routes (verify actual directory name)
index.js         Service bootstrap
loadTest.js      Autocannon test
package.json
.env.example
README.md
docs/
```

This documentation is reconstructed from development discussions and user-reported tests, not a source-code audit. Verify route names, environment variables, middleware order and response fields against the running implementation before publishing as a stable API contract.
