# Uberes Delivery Roadmap

**Status:** Proposed sequence; dates and owners to be agreed after discovery.

| Stage | Deliverables | Dependencies | Exit evidence |
|---|---|---|---|
| 0 — Discovery | Personas, journeys, requirements, data map, integration inventory, risk register, success metrics | Stakeholder access | Signed-off scope and priorities |
| 1 — Foundation | Development standards, CI, environments, identity approach, database migrations, logging/monitoring baseline | Stage 0 decisions | Secure skeleton deploys to non-production |
| 2 — Read-only experience | Web shell, API boundary, session, knowledge source registry, retrieval and citations | Approved knowledge sources | Golden-set evaluation and user acceptance |
| 3 — Controlled workflow | Tool registry, deterministic business services, workflow state, idempotency, approval and audit | Approved use cases and integrations | Negative/abuse/failure tests pass |
| 4 — Pilot readiness | Threat model, privacy review, support runbooks, accessibility, performance, UAT | Stages 1–3 | Formal go/no-go |
| 5 — Limited pilot | Restricted cohort, monitoring, feedback, incident process | Go decision | Pilot report against agreed thresholds |
| 6 — Expansion | Prioritized journeys, integrations and scale improvements | Pilot evidence | Separate approval for each expansion |

## Pilot guardrails

- Start with one or two low-risk journeys.
- Prefer read-only answers and guided workflows before write operations.
- Use synthetic or appropriately minimized test data until approvals are complete.
- No autonomous financial, legal, account-changing or otherwise high-impact actions in the initial pilot.
- Define stop conditions and a named decision-maker before inviting users.

## Planning rule

Do not assign calendar commitments until scope, owners, dependencies, procurement and availability are confirmed. Each stage should have an explicit owner, estimate, risks and acceptance criteria.
