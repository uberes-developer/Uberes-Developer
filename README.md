# Uberes — Developer Repository

> **Status:** Architecture foundation and initial web scaffold established. The Next.js web application builds and deploys successfully. Production application functionality and backend services remain to be implemented.

This repository is the working home for the Uberes platform. The initial delivery establishes the architecture blueprint, engineering conventions, security baseline, delivery roadmap, and application boundaries before implementation begins.

## Project direction

Build Uberes as a secure, maintainable AI-enabled service platform—not as an unconstrained chatbot. AI interprets requests and coordinates approved capabilities; deterministic services remain authoritative for permissions, business rules, and transactions.

## Repository map

| Path | Responsibility |
|---|---|
| `apps/web` | Next.js and TypeScript user experience |
| `services/api` | Python and FastAPI application/API boundary |
| `packages/shared` | Versioned contracts and shared schemas |
| `infrastructure` | Deployment, environment and infrastructure definitions |
| `docs/architecture` | Architecture blueprint and decision records |
| `docs/security` | Security, privacy and threat-model guidance |
| `docs/implementation` | Delivery roadmap and work breakdown |
| `tests` | Cross-component test strategy and fixtures |

## Proposed technology direction

- **Web:** Next.js + TypeScript.
- **API:** Python + FastAPI.
- **AI:** OpenAI API behind a provider/service boundary, with structured outputs and explicitly registered tools.
- **Data:** PostgreSQL as the system of record. Vector search is optional and should be introduced only for validated retrieval needs.
- **Identity:** Select an identity provider after requirements, user types and access model are confirmed.
- **Hosting:** Select after data residency, operational ownership, cost and security requirements are assessed.
- **Engineering:** GitHub pull requests, automated checks, tests, dependency review and documented decisions.

These are proposed defaults, not final procurement or deployment decisions. See [ADR-0001](docs/architecture/decisions/ADR-0001-proposed-technology-and-modular-monolith.md).

## Getting started

This repository contains the initial Next.js web scaffold in apps/web, alongside the architecture documentation and implementation planning. The web scaffold is deployable, but it is not yet a production application. Backend services, business capabilities and production integrations remain to be implemented. Read the following documents in order:

1. [Implementation blueprint](docs/architecture/implementation-blueprint.md)
2. [Security baseline](docs/security/security-baseline.md)
3. [Architecture decision record](docs/architecture/decisions/ADR-0001-proposed-technology-and-modular-monolith.md)
4. [Delivery roadmap](docs/implementation/roadmap.md)
5. [Initial work breakdown](docs/implementation/work-items.md)

Do not add secrets, production customer data, or live credentials to this repository. Use local environment files excluded by Git and an approved secrets manager for deployed environments.

## Working agreements

- Work on feature branches; do not commit directly to `main`.
- Open a pull request for review and record material design changes as ADRs.
- Keep business rules and authorization in deterministic server-side services.
- Treat model output, retrieved content, uploaded files and external tool responses as untrusted input.
- Make changes testable, observable, documented and reversible.
- Do not enable real-world actions or connect production systems until the relevant approval, authorization, audit and rollback controls exist.

## Current milestone

**Milestone 0 — Foundation:** establish architecture, security and engineering decisions; confirm requirements; then implement the smallest end-to-end vertical slice.
