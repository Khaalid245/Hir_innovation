# Runbook: Zero-Downtime Secret & Credential Rotation

- **Target Component:** API Keys, Database Passwords, JWT Signing Keys, TLS Certificates
- **Severity Level:** SEV-2 / Scheduled Security Maintenance
- **Estimated MTTR:** 20-40 minutes
- **Human Approval Required:** MANDATORY (Approval Gate 4: Production secret rotation).

## 1. Pre-Rotation Preparation (Read-Only)
1. Verify target environment variable names in `.agents/memory/operations/deployment_specs.yaml`.
2. Confirm dual-key / phased rotation support in application service:
   - Phase 1: Dual-key accept (accept old and new signing keys/passwords).
   - Phase 2: Cutover issuer to new key.
   - Phase 3: Retire old key after token TTL expiration.

## 2. Human Approval Gate Stop
1. Present rotation plan, affected services, and rollback plan to Project Owner.
2. **Stop and wait for explicit Project Owner authorization.**

## 3. Execution (Dual-Key Cutover)
1. Generate new high-entropy credential in external secret manager (never log or store raw value in git or memory).
2. Update secret reference in production secret store.
3. Trigger rolling restart of consumers to reload updated credentials.
4. Verify application authentication logs for zero auth failures.

## 4. Post-Rotation Verification
1. Confirm zero 401/403 spikes in Prometheus metrics:
   ```promql
   rate(http_requests_total{status="401"}[5m])
   ```
2. Archive old credential reference after validation.
