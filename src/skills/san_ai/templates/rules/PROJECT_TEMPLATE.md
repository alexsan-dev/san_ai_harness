---
trigger: always_on
---
# PROJECT ENGINEERING RULES (`PROJECT.md`)

> Single source of truth for stack, commands, `PROJECT_PROFILE`, installed external skills, integrations, production/deployment topology, and Dual-Harness `.agents/models.json` routing. Keep refreshed with `/san_ai sync`.

---

## 1. PROJECT PROFILE (`PROJECT_PROFILE`)

* **Active profile:** `PROJECT_PROFILE: [global_saas | cli_devtools | api_platform | mobile_consumer | low_bandwidth_offline]`

| Profile | Key Engineering Constraints |
| :--- | :--- |
| `global_saas` | Multi-tenant isolation, GDPR/SOC2 readiness, structured observability |
| `cli_devtools` | Fast startup, minimal runtime deps, POSIX flags, optional `--json` output |
| `api_platform` | OpenAPI 3.1 / Zod contract-first, rate limiting, idempotency keys |
| `mobile_consumer` | Touch targets `>= 44x44px`, resilient offline queue, deep links |
| `low_bandwidth_offline` | Aggressive asset budgets, async payment flows, offline-first caching |

---

## 2. VERIFIED STACK & COMMANDS

* **Runtime & Framework:** `[e.g., Node 22 / TypeScript / Next.js / Laravel / Python / Go]`
* **Database & Cache:** `[e.g., PostgreSQL / SQLite / Redis]`
* **Test Command:** `[e.g., npm test]`
* **Lint / Typecheck Command:** `[e.g., npx tsc --noEmit && npm run lint]`
* **Build Command:** `[e.g., npm run build]`

---

## 3. INSTALLED EXTERNAL SKILLS

Companion skills detected by `/san_ai init` / `/san_ai sync` so `plan` and `build` compose with them automatically:
* `[e.g., impeccable — UI/UX design, shape, critique, audit, polish]`

---

## 4. INTEGRATIONS, PRODUCTION & DEPLOYMENT CONTEXT

*Record factual topology only — env var NAMES, never secret values or tokens. Keep refreshed via `/san_ai sync` (opt-in read-only `gh`, `ssh`, `wrangler`, `docker` probes after user approval).*

* **Third-Party Integrations:** `[e.g., GitHub Actions, SMTP provider, Payment webhooks, Object storage]`
* **Production Runtime:** `[e.g., Host/platform, process manager, DB/cache engines, active vs deferred features]`
* **Deployment & Rollback:** `[e.g., CI workflow, atomic swap/pinned tag, < 30s rollback command, backup restore status]`

---

## 5. DUAL-HARNESS ROUTING (`.agents/models.json`)

Orchestrator inherits your active `/model` (`inherit-user-model`). Configure workers with `san-harness models`.

| Worker | Access | Executor Source | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| `san-explorer` | Read-only (`sandbox`) | `agy.executor` \| `opencode.executor` | Codebase recon (`file:line`), `detect_context_probes.mjs`, 2+ options |
| `san-architect` | Read-only (`off`) | `agy.executor` \| `opencode.executor` | Pre-Mortem, Contract-First schemas, wave plans, diagram specs, ADR |
| `san-builder` | Write (`auto`) | `agy.executor` \| `opencode.executor` | Modular code, ACID DB, real tests, DevOps, docs/handover, external skills |
| `san-auditor` | Read-only (`auto`) | `agy.executor` \| `opencode.executor` | OWASP/IDOR/secrets, test substance, DOM/PNG, `PASS \| REWORK` |

---

## 6. QUALITY & HYGIENE INVARIANTS

1. **Adaptive Execution:** Small / single-layer task -> direct `Plan -> Execute`. Multi-layer / parallel waves -> `swarm` (Antigravity) or `san_swarm` (OpenCode V2.3) with disjoint file ownership.
2. **Zero Testing Theater:** No `--passWithNoTests`, `|| true`, `--no-verify`, tautological assertions, or silent `.skip`. Never check off `- [x]` without executed `exit 0` proof.
3. **Secret Hygiene:** Never hardcode live API keys, private keys, or real DB credentials in source files, docs, or diagrams.
4. **Context Hygiene:** No AST cache files. Compact around `120k` tokens (`/compact`).
5. **Fast-Track Hygiene:** Orchestrator may directly check off verified `- [x]` items, archive completed roadmaps, update `CHANGELOG.md`, and refine `.agents/rules/*.md`.
