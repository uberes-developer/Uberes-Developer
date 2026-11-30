# Test strategy

Test layers planned:
- Unit: business rules, validation, authorization and workflow state.
- Contract: API and tool schemas.
- Integration: database, identity, retrieval and external adapters.
- End-to-end: critical user journeys.
- AI evaluation: grounding, tool choice, prompt injection and regression.
- Security and operations: dependency checks, abuse cases, backup/restore and failure recovery.

Test data must be synthetic or appropriately minimized. Never place production secrets or personal data in fixtures.
