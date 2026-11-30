# ADR-0001: Proposed Technology Direction and Modular Monolith

- **Status:** Proposed
- **Date:** 2026-11-29
- **Decision owners:** Product and engineering stakeholders (to be assigned)
- **Related:** [Implementation Blueprint](../implementation-blueprint.md)

## Context

Uberes needs a secure, maintainable foundation for an AI-enabled service platform. Requirements, user journeys, data classification, integration constraints, expected scale and operational ownership are not yet fully established. The initial repository has no application code.

## Proposed decision

Use a modular monorepo and begin with a modular application rather than premature microservices.

Evaluate the following defaults:

- Next.js + TypeScript for the web experience.
- Python + FastAPI for the API and orchestration boundary.
- PostgreSQL for transactional and operational data.
- OpenAI API behind an internal adapter, using structured outputs and narrowly scoped tool definitions.
- GitHub pull requests and automated quality/security checks.
- Managed hosting and managed identity selected after security, residency and cost review.

## Rationale

- Clear separation of browser, API, deterministic capability, AI orchestration and data responsibilities.
- Strong typing and testability at the boundaries.
- Lower operational complexity for an early pilot.
- Ability to split components later if justified by scale, isolation or ownership.
- Provider and platform adapters reduce avoidable lock-in.

## Consequences and constraints

- The team must define API and shared-schema ownership.
- The model must not have direct unrestricted database access.
- Authorization and business rules remain server-side and deterministic.
- Hosting, identity, vector search and automation products remain open decisions.
- A modular monolith still requires clear boundaries, observability, tests and migration discipline.

## Alternatives considered

1. **Harden existing application:** not currently assessable because the repository contains no application implementation.
2. **Full microservices from day one:** rejected for now due to added deployment, networking, observability and operational overhead without proven need.
3. **No-code/automation-first platform:** may help selected low-risk workflows, but is not recommended as the sole foundation for security-critical business logic.
4. **Single chatbot application with direct tool access:** rejected because it blurs policy, authorization, workflow and model responsibilities.

## Revisit when

Revisit after discovery, or when deployment scale, team structure, data isolation, regulatory requirements or release independence provide evidence that the proposed boundaries need to change.
