# Runbook: Emergency Production Hotfix

- **Target Component:** Production Codebase & Runtime Services
- **Severity Level:** SEV-1
- **Estimated MTTR:** 15-30 minutes
- **Human Approval Required:** MANDATORY (Approval Gate 5: Production incident hotfix).

## 1. Hotfix Branch Isolation
1. Create dedicated hotfix branch from the current production tag:
   ```bash
   git checkout -b hotfix/<incident-id>-<slug> <production-tag>
   ```

## 2. Minimal Scoped Fix & Testing
1. Apply the minimal coherent fix strictly addressing the defect.
2. Run focused regression tests and capture raw command output:
   ```bash
   pytest tests/test_hotfix.py -v
   ```

## 3. Expedited Verification Gate
1. Submit deliverable to `aief-qa-engineer` and `aief-security-engineer` for emergency dual-gate sign-off.
2. Verify zero regression across core user journeys.

## 4. Human Approval Gate Stop
1. Present hotfix diff, raw test evidence, and PRR checklist to the Project Owner.
2. **Stop and wait for explicit Project Owner authorization.**

## 5. Deployment & Release Tagging
1. Deploy hotfix container image to production following approved deployment strategy.
2. Tag release with incremented patch version:
   ```bash
   git tag -a v1.0.1 -m "hotfix: resolved incident <incident-id>"
   ```
3. Merge hotfix back into development branch to prevent regression.
