# AIEF Conflict Escalation Record (CER) Template

*Used by the AI Engineering Director and System Architect to formally document and escalate contradictions between approved project documents to the Project Owner. Automatic precedence resolution is strictly forbidden.*

```yaml
conflict_escalation_record:
  conflict_id: "CER-[000]"
  detection_timestamp: "YYYY-MM-DDTHH:MM:SSZ"
  conflict_type: "CROSS_DOCUMENT_CONTRADICTION | INTRA_DOCUMENT_CONTRADICTION | CODE_VS_SPEC_DEVIATION"
  severity: "BLOCKER"

  document_a:
    title: "Document A Name"
    source_location: "path/to/doc_a.md"
    declared_version: "vX.Y"
    revision_date: "YYYY-MM-DD"
    approval_status: "APPROVED_BY_PO"
    affected_section: "Section X.Y (REQ-ID)"
    mandated_requirement: |
      Exact quote or summary of requirement from Document A.

  document_b:
    title: "Document B Name"
    source_location: "path/to/doc_b.md"
    declared_version: "vX.Y"
    revision_date: "YYYY-MM-DD"
    approval_status: "APPROVED_BY_PO"
    affected_section: "Section X.Y (REQ-ID)"
    mandated_requirement: |
      Exact quote or summary of contradictory requirement from Document B.

  technical_and_business_consequences:
    adoption_of_a_consequences: |
      Detail architectural, performance, cost, and delivery impacts if Document A is followed.
    adoption_of_b_consequences: |
      Detail architectural, performance, cost, and delivery impacts if Document B is followed.

  architectural_evaluation:
    evaluating_agent: "aief-system-architect"
    observations: |
      Objective technical trade-off analysis without making unauthorized assumptions.

  recommended_gate_action: "HALT_ONBOARDING_GATE"
  escalation_target: "Project Owner"
  resolution_status: "PENDING_PO_DECISION"

  # To be populated upon Project Owner decision:
  project_owner_resolution:
    decision_date: ""
    binding_decision: ""
    superseded_document: ""
    approved_by: "Project Owner (Human)"
```
