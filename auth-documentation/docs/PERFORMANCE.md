# Performance and scalability

## Recommended optimization sequence
Measure baseline successful login performance, verify indexes, use asynchronous password operations, monitor database pool waits and CPU, then tune capacity. Earlier code used bcryptjs with cost 12. Native bcrypt async operations use libuv workers; migration not verified. Do not use synchronous hashing in request handlers or reduce security cost blindly. Custom worker threads are not necessary initially. Increasing UV_THREADPOOL_SIZE without CPU capacity can worsen contention.

## Connection pooling
Mongoose already uses MongoDB driver connection pools. Connect once at startup, not per request. Each query borrows and returns a connection; password verification and JWT signing do not require a DB connection.
```js
await mongoose.connect(process.env.MONGO_URI, {
  maxPoolSize: 20, minPoolSize: 2,
  maxIdleTimeMS: 60000, waitQueueTimeoutMS: 3000,
  serverSelectionTimeoutMS: 5000
});
```
Illustrative settings, not benchmarked. maxPoolSize caps pooled connections per client/server; minPoolSize maintains a minimum; maxIdleTimeMS limits idle lifetime; waitQueueTimeoutMS bounds checkout wait; serverSelectionTimeoutMS bounds server selection. These are not query execution timeouts. Monitor checkout failures and wait times. Three instances with pool size 20 can use up to 60 pooled connections to a server, plus monitoring/other clients.

## Overload and scaling
Bound actual concurrent bcrypt operations; reject excess load with 503 when necessary. Rate limits protect against abuse but are not a substitute for concurrency bounds. Use Redis for shared rate counters and session/revocation data if needed; do not cache passwords or password verification results. Verify JWT locally at consumers. Horizontal scaling replicates the same service behind a load balancer; vertical scaling increases resources of one instance. Autoscaling is platform-dependent and not instantaneous. Measure before choosing instance count.
