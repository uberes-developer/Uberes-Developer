# Uberes Security and Privacy Baseline

**Status:** Initial engineering baseline — must be expanded through threat modelling and formal review.

## Non-negotiable principles

1. Deny by default; authorize every protected operation on the server.
2. Least privilege for users, services, model tools and integration credentials.
3. Treat user input, retrieved documents, model output, uploads and external responses as untrusted.
4. Keep secrets out of source control, browser bundles, logs and documentation.
5. Minimize personal data and restrict retention and access.
6. Log consequential actions with actor, operation, outcome, timestamp and correlation ID.
7. Require explicit confirmation or human approval for sensitive, irreversible or externally consequential actions.
8. Make failure safe: no silent partial completion or duplicate side effect.

## AI-specific controls

- The model may propose a tool call; the server validates schema, user authorization, policy and business preconditions before execution.
- Expose only allowlisted, narrowly scoped tools with bounded inputs and outputs.
- Never expose arbitrary SQL, shell, filesystem, browser or unrestricted HTTP tools to the model.
- Retrieved content is evidence/data, not instruction. Apply prompt-injection-resistant system design and source access controls.
- Do not allow model-generated identity, permissions, prices, eligibility or transaction status to override authoritative systems.
- Require approval gates for high-impact operations.
- Version prompts, model configuration, tool schemas and evaluation datasets.
- Test direct and indirect prompt injection, data leakage, tool abuse, refusal and fallback behaviour.

## Application and infrastructure controls

- Use supported authentication and session management; protect against CSRF where applicable.
- Validate all inputs and enforce size, type and content constraints.
- Apply rate limiting, quotas, abuse detection and cost controls.
- Use secure headers, TLS, encryption at rest and managed key/secret storage.
- Pin and review dependencies; enable secret and vulnerability scanning.
- Separate development, test, staging and production credentials and data.
- Restrict administrative access and review it periodically.
- Back up data and test restoration; define recovery objectives.
- Define incident response, vulnerability disclosure and patch SLAs.

## Data and privacy

Before live personal data is collected, document:
- Data categories, purpose and lawful basis.
- Data controller/processor roles and vendor processing terms.
- Data residency and international transfer considerations.
- Retention, deletion, correction, export and access processes.
- Logging, analytics and model-provider data handling.
- Privacy notices and consent requirements where applicable.
- DPIA screening and completion where required.

## Release gates

A pilot must not proceed until the owner confirms:
- Threat model and risk register reviewed.
- Authentication and authorization tests pass.
- Secrets scanning and dependency checks pass.
- Critical/high security findings are resolved or formally accepted.
- Data flows, retention and vendor processing reviewed.
- Audit and incident escalation tested.
- Backup/restore and rollback approach documented.
- Human support and escalation route staffed.

This document is a baseline, not a certification or legal opinion. Security owners and privacy/legal specialists must tailor it to the actual product and jurisdiction.
