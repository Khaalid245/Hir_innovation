# Runbook: Database Point-In-Time Restoration & Recovery

- **Target Component:** Production Relational Database (PostgreSQL / MySQL)
- **Severity Level:** SEV-1
- **Estimated MTTR:** 30-60 minutes
- **Human Approval Required:** MANDATORY (Approval Gate 6: Production database restoration that could overwrite existing data).

## 1. Disaster Assessment & Point-In-Time Identification
1. Identify target restoration timestamp (prior to data corruption or incident trigger).
2. Verify available base backups and continuous WAL archives.
3. Confirm RPO/RTO parameters from `.agents/memory/operations/deployment_specs.yaml`.

## 2. Sandbox Verification (Non-Destructive Dry-Run)
1. Restore backup to an isolated, non-production sandbox database.
2. Execute integrity and row count queries:
   ```sql
   SELECT count(*) FROM users;
   SELECT max(created_at) FROM transactions;
   ```
3. Confirm data consistency and absence of corruption.

## 3. Human Approval Gate Stop
1. Present target timestamp, sandbox validation results, estimated downtime, and data loss delta to Project Owner.
2. **Stop and wait for explicit Project Owner authorization.**

## 4. Production Restoration Execution
1. Place application into maintenance mode to prevent incoming writes.
2. Take safety snapshot of current corrupted state for forensic analysis.
3. Apply base backup and replay WAL logs up to approved target timestamp.
4. Run verification queries to ensure database integrity.

## 5. Service Re-Enablement & Verification
1. Disable maintenance mode and resume web traffic.
2. Monitor database query latency and error rates for 15 minutes.
3. Record restoration drill or recovery incident in `.agents/memory/operations/incidents.yaml`.
