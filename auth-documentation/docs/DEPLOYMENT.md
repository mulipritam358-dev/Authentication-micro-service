# Deployment (planned)

No production platform has been selected or verified. Deploy Auth independently of PG, with private service networking where possible, HTTPS, secure service credentials, managed secrets and shared MongoDB. Configure port from environment and listen only after database startup succeeds. Add liveness and readiness checks; readiness should reflect dependency availability. Configure graceful shutdown and bounded request timeouts.

For multiple instances, share compatible signing keys and persistent state; use shared rate-limit storage. Keep database connection budget across all replicas. Configure health-based routing, min/max replicas and autoscaling based on measured CPU/concurrency/latency. Managed platforms may provide routing and scaling; VPS/VM deployments usually require explicit configuration. Validate failover and load tests before production. Maintain backups, monitoring, alerting and rollback procedures.

## Release gates
Verified API contract; service authentication; tenant isolation tests; safe signup recovery; token lifecycle; security review; successful load benchmark; operational monitoring; no secrets in Git.
