# Runbook: Service Lifecycle Management

- **Target Component:** Application Web Service & Workers
- **Severity Level:** SEV-2 / SEV-3
- **Estimated MTTR:** 5-10 minutes
- **Human Approval Required:** NO for read-only diagnostics or non-destructive restarts; YES for production scaling or traffic draining.

## 1. Symptoms & Detection
- Alert fires: `HighErrorRate5xx` or `ContainerRestartLoop`.
- Response latency spike or healthcheck failures (`/healthz` returning 500 or timeout).

## 2. Pre-Checks (Read-Only Diagnostics)
1. Inspect container logs:
   ```bash
   docker logs --tail 100 <container-id>
   ```
2. Check memory and CPU usage:
   ```bash
   docker stats --no-stream
   ```
3. Verify database connectivity:
   ```bash
   curl -s http://localhost:8000/healthz
   ```

## 3. Graceful Restart Procedure
1. Notify on-call team of scheduled restart.
2. Send `SIGTERM` to initiate graceful shutdown and request draining:
   ```bash
   docker stop --time 30 <container-id>
   ```
3. Start replacement container:
   ```bash
   docker compose up -d --no-deps web
   ```

## 4. Post-Mitigation Verification
1. Poll `/readyz` until HTTP 200 is confirmed:
   ```bash
   curl -I http://localhost:8000/readyz
   ```
2. Verify error rate returns to $< 0.1\%$ in Prometheus metrics.
