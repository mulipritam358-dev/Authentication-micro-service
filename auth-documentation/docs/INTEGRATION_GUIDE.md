# Onboarding a new application

Audience: consuming backend developers. PG Management is the first reported working integration.

## 1. Register the application
Auth administrator creates a record in applications, e.g. EC001 / E-commerce / allowedRoles Admin, Customer / defaultRole Customer / isActive true. No public registration endpoint has been confirmed. Provide the consuming developer with applicationId, base URL, verified API contract and secure service credentials when implemented.

## 2. Configure consuming backend
```env
APPLICATION_ID=EC001
AUTH_SERVICE_URL=http://localhost:8080
```
Use PG001 for PG Management. Never accept applicationId from the public frontend as authoritative.

## 3. Create service connector
```js
const axios = require('axios');
const client = axios.create({baseURL: process.env.AUTH_SERVICE_URL, timeout: 5000});
async function signupUser(email, password) {
  const {data} = await client.post('/api/auth-services/user', {
    applicationId: process.env.APPLICATION_ID, email, password
  });
  return data;
}
async function loginUser(email, password) {
  // Replace with verified login path.
  const {data} = await client.post('/api/auth-services/login', {
    applicationId: process.env.APPLICATION_ID, email, password
  });
  return data;
}
module.exports = {signupUser, loginUser};
```
Development example only: add authenticated service transport before production.

## 4. Signup integration
Validate local profile fields before calling Auth. Extract `response.user.authUserId` (verify contract), create local profile with unique authUserId, and return sanitized profile. Plan recovery for Auth success followed by local DB failure. Do not blindly retry signup after a timeout.

## 5. Login integration
Send email/password plus backend-configured applicationId. Verify returned JWT signature, expiry, issuer and audience; retrieve profile by subject. Prefer asymmetric signing (Auth private key, consumer public key). If using an HTTP-only cookie, configure Secure in production, appropriate SameSite, CSRF protection and explicit credentialed CORS. Do not log credentials or tokens.

## 6. Acceptance checklist
- Valid signup creates credential and local profile with matching ID.
- Duplicate same-app signup rejected; same email in another app allowed.
- Valid login returns usable token; wrong password rejected.
- Wrong-app token rejected by consumer.
- Rate limiting does not block all users behind one consuming backend IP.
- Service failure and partial signup handled safely.
