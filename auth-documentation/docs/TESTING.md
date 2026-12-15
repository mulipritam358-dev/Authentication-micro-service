# Testing

## Reported observations
| Test | Observation |
|---|---|
| Signup | User created after variable name and response method fixes |
| Login | Reported working with registered credentials |
| Initial Autocannon | 20 connections, 30.16 s, 48,334 non-2xx, zero 2xx; avg latency 11.96 ms, avg 1,611.14 responses/s |
| Subsequent run | 159,902 non-2xx, zero 2xx, zero timeouts/errors |
| Diagnosis | Initial endpoint returned 404; corrected route works |
| Rate limiter | Allowed requests succeed, excess rejected as reported |
| Limiter disabled locally | Successful login requests reported; final numerical report not supplied |

The first two runs measure unsuccessful HTTP responses, not successful authentication throughput. No production capacity is established.

## Reproduce
Use Postman to confirm actual endpoint and valid test credentials first. Test missing fields, invalid application, duplicate signup, incorrect password, expired/wrong-app token and rate limits. Then use a dedicated local test account.
```js
const autocannon = require('autocannon');
const instance = autocannon({
  url: process.env.TEST_LOGIN_URL,
  connections: 20, duration: 30, method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({applicationId:'PG001', email:process.env.TEST_EMAIL, password:process.env.TEST_PASSWORD})
}, (err, result) => {
  if (err) return console.error(err.message);
  console.log('Status codes:', result.statusCodeStats);
  console.log('2xx:', result['2xx'], 'Non-2xx:', result.non2xx);
  console.log('Timeouts:', result.timeouts, 'Errors:', result.errors);
});
autocannon.track(instance);
```
Install `npm install --save-dev autocannon`; set environment variables in your shell and run `node loadTest.js`. Never commit test credentials. Run 1 request, then 5, 10, 20, 50 concurrent connections as capacity permits. Separate limiter tests from successful throughput tests. Record successful RPS, p50/p99 latency, CPU, memory, event loop delay, errors and pool wait. Stop on excessive resource usage. Restore limiter after testing.
