# Uberes Implementation Blueprint

**Document:** Architecture and engineering baseline  
**Version:** 1.0  
**Status:** Proposed — subject to discovery and stakeholder approval  
**Repository baseline:** Initial commit on `main`; this branch establishes the planning foundation.

## 1. Executive intent

Uberes is to be developed as an AI-enabled service platform with a controlled, auditable path from user intent to approved business capability. It must not rely on a language model as the authority for identity, permissions, policy, prices, eligibility, records, or transaction outcomes.

The architecture should support a safe pilot first and allow capabilities to expand without requiring a premature enterprise-scale distributed system.

## 2. Outcomes and quality attributes

1. **Useful:** resolve clearly defined user journeys with measurable task completion.
2. **Grounded:** use approved, current knowledge and disclose uncertainty or missing information.
3. **Controlled:** execute only explicitly registered operations after server-side validation and authorization.
4. **Private:** minimize personal data, define retention, and restrict access by role and purpose.
5. **Reliable:** handle timeouts, retries, duplicate requests, partial failures and human handoff.
6. **Observable:** correlate requests, model calls, tool invocations and workflow outcomes without logging secrets or unnecessary personal data.
7. **Maintainable:** modular boundaries, typed contracts, automated tests and documented decisions.
8. **Cost-aware:** measure cost per successfully completed journey, not just cost per model call.

## 3. Logical architecture

```text
People / Staff / Approved Channels
              |
       Next.js Web Experience
              |
       API / Session Boundary
              |
     Identity + Authorization
              |
      Application Orchestrator
        /          |          \
  AI Adapter   Workflow     Policy / Rules
               Engine        Services
        \          |          /
          Capability Services
          /        |         \
       Knowledge  Business   Human
       Retrieval  Data       Handoff
          \        |         /
          Integration Adapters
       (allowlisted external systems)
              |
   PostgreSQL / Object Storage / Audit
              |
       Monitoring and Operations
```

This is a logical view, not a deployment diagram. It does not prescribe separate services or infrastructure for every box.

## 4. Component responsibilities

### 4.1 Web experience — `apps/web`

- Responsive and accessible user interface.
- Authentication experience and session-aware navigation.
- Conversation and task status presentation.
- Clear confirmation for consequential actions.
- No privileged secrets, database credentials or authorization decisions in browser code.

### 4.2 API and application boundary — `services/api`

- Validate request shape, size, identity and session context.
- Enforce rate limits and authorization before capability execution.
- Own API contracts, request IDs, idempotency and error mapping.
- Keep model-provider credentials and integration secrets server-side.
- Expose only purpose-built endpoints; never expose arbitrary database or shell access to the model.

### 4.3 AI orchestration

- Convert user intent into typed, constrained proposals.
- Use approved prompts, model settings, structured outputs and registered tools.
- Treat model output as untrusted until schema validation and policy checks pass.
- Separate answer generation from tool execution.
- Require explicit confirmation or human approval for sensitive or irreversible actions.
- Provide a safe fallback when confidence, grounding or policy requirements are not met.

### 4.4 Deterministic capability services

Business rules, eligibility, permissions, calculations and transaction state must be implemented in ordinary application code or authoritative external systems. The model may explain or request these operations; it must not invent their result.

### 4.5 Knowledge and retrieval

- Maintain an approved source register with owner, source URL/location, version, effective date and review date.
- Apply access controls before retrieval, not merely after generation.
- Preserve provenance and provide citations or source references where appropriate.
- Define ingestion, review, expiry, correction and removal processes.
- Defend against prompt injection in retrieved documents; retrieved text is data, not instructions.

### 4.6 Workflow and integrations

- Use explicit workflow states for multi-step tasks.
- Define timeouts, retry policy, idempotency keys, compensation and human escalation.
- Use allowlisted integration adapters with narrow permissions and typed request/response schemas.
- Keep external side effects behind authorization and audit boundaries.
- n8n or similar automation may support low-risk integration workflows, but must not become the sole authority for core business rules or sensitive transactions.

### 4.7 Data foundation

- PostgreSQL is the proposed transactional system of record.
- Use migrations, constraints, indexes, backups and tested restore procedures.
- Introduce vector search only where retrieval evaluation demonstrates a need.
- Separate operational data, knowledge source records, audit events and analytics where their access/retention requirements differ.
- Define retention, deletion, export and data-subject request procedures before production data is collected.

## 5. Proposed repository and deployment boundaries

The initial repository is a modular monorepo:

- `apps/web`: frontend application.
- `services/api`: backend API and orchestration.
- `packages/shared`: schemas/contracts that genuinely need to be shared.
- `infrastructure`: deployment definitions and environment configuration.
- `docs`: architecture, security, decisions and runbooks.
- `tests`: integration and end-to-end test assets.

Start as a modular application with clear internal boundaries. Split into independently deployed services only when scale, security isolation, team ownership or release cadence provides a demonstrated reason.

## 6. Security and privacy controls

Security is a release requirement, not a later enhancement.

- Threat-model the system and each new integration.
- Use least privilege, deny-by-default authorization and server-side enforcement.
- Store secrets only in approved secret stores; rotate and revoke credentials.
- Encrypt data in transit and at rest using platform-supported controls.
- Validate and constrain uploads, URLs, tool arguments and external responses.
- Protect against prompt injection, data exfiltration, insecure direct object references, SSRF, injection and abuse.
- Apply rate limits, quotas, abuse monitoring and cost ceilings.
- Maintain tamper-resistant audit records for consequential operations.
- Avoid logging full conversations or sensitive payloads by default.
- Define incident response, backup/restore, vulnerability handling and access review.
- Complete privacy assessment, lawful-basis analysis, retention schedule and DPIA screening as applicable before live personal data is processed.

See [Security Baseline](../security/security-baseline.md). This blueprint is not a substitute for legal, privacy or security review.

## 7. Reliability and observability

Every request should have a correlation ID. Record structured operational events for API latency, errors, model latency, token/cost usage, retrieval quality, tool proposals, tool outcomes, workflow state and handoff. Redact secrets and minimize personal data.

Set service objectives only after pilot requirements and baseline measurements are agreed. Test degraded modes, provider outages, database failure, timeouts and duplicate submissions.

## 8. Testing strategy

- **Unit:** business rules, authorization, validation, state transitions and error handling.
- **Contract:** API schemas, tool schemas and integration adapters.
- **Integration:** database, identity, retrieval and workflow boundaries.
- **End-to-end:** critical user journeys across browser and API.
- **Security:** dependency scanning, secret scanning, static analysis, authorization tests and targeted penetration testing.
- **AI evaluation:** golden test set, groundedness, refusal/policy behaviour, prompt injection resistance, tool selection and regression checks.
- **Operational:** load, rate limiting, backup/restore and failure recovery.

AI evaluations must be repeatable and versioned; a prompt or model change should not bypass regression evaluation.

## 9. Delivery phases and exit gates

| Phase | Main work | Exit gate |
|---|---|---|
| 0. Discovery | Users, journeys, data, policies, integrations, constraints | Approved requirements and risk register |
| 1. Foundation | Repo, environments, CI, identity design, data model, observability | Secure deployable skeleton and reviewed ADRs |
| 2. Core experience | Web/API, session, knowledge retrieval, evaluation harness | Tested read-only journey with source grounding |
| 3. Controlled capabilities | Deterministic services, tool registry, workflow state, approvals | Negative authorization and failure tests pass |
| 4. Pilot readiness | Threat model, privacy review, support, runbooks, UAT | Formal pilot go/no-go |
| 5. Controlled pilot | Limited users and data, monitoring, feedback | Evidence-based pilot review |
| 6. Expansion | More journeys/integrations based on measured value | Separate approval per expansion |

## 10. Initial pilot scope recommendation

Start with one or two high-value, low-risk journeys. Prefer read-only information and guided workflows first. Do not begin with autonomous payments, binding commitments, account changes, sensitive-data disclosure or unrestricted external actions.

For each journey document: target user, entry conditions, required data, authoritative source, permitted tools, prohibited actions, confirmation points, failure states, escalation path, success metric and owner.

## 11. Measures of success

Agree numerical thresholds during discovery. Measure at minimum:

- Task completion and abandonment.
- Correctness and source-grounding on an approved evaluation set.
- Unsafe or unauthorized action rate (target zero).
- Human escalation rate and resolution time.
- Latency and availability.
- Cost per successful journey.
- User satisfaction and repeat usage.
- Data incidents, policy violations and unresolved critical vulnerabilities.

## 12. Decisions still open

Do not finalize hosting, identity provider, vector database, automation platform, analytics vendor, model choice or commercial plan until requirements are known. Resolve data residency, expected load, integration landscape, budget, operational ownership, support hours and compliance obligations first.

## 13. Assumptions and limitations

- This plan is based on the agreed strategic proposal and the repository's initial state.
- The repository initially contained only a minimal README; no existing application implementation was available for comparison.
- No production requirements, code, data model, external integration contracts or deployment environment have yet been inspected.
- Technology choices are recommendations for evaluation, not approvals or evidence of implemented controls.

## 14. Approval

Before production implementation, stakeholders should approve the pilot journeys, data classification, hosting/residency approach, identity model, risk ownership, success thresholds and go/no-go authority.
