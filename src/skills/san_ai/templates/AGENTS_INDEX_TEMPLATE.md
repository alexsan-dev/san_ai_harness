<!-- san_* context (generated) -->
<!-- opencode context (generated) -->
# CONSTITUTION & WORKFLOW (`AGENTS.md`)

> **SAN AI Harness v4.0 (Unified `/san_ai` Edition):** Orchestrator inherits your active `/model` (`inherit-user-model`). Workers are configured in `.agents/models.json` (`san-harness models`). Run `san-harness flow` anytime for the cheat sheet.

## 1. UNIFIED `/san_ai` FLOW (7 VERBS)

`/san_ai init` -> `sync` -> `plan` -> `build` -> `verify` -> `ship` -> `handover`

1. **`init`:** Bootstrap repo rules, scan stack & external skills (`detect_context_probes.mjs`), isolate `.agents/` from Git.
2. **`sync`:** Refresh evolved UI/architecture/backend/integrations/prod/deploy context (opt-in read-only `gh`/`ssh`/`wrangler` probes after user approval; zero secrets).
3. **`plan`:** Socratic framing, Pre-Mortem, 3-option scoring -> Prompt-Roadmap (`.md`, `/goal` + `/impeccable`) + **Visual HTML/SVG Technical Plan** (`render_plan_html.mjs --serve`).
4. **`build`:** Direct `Plan -> Execute` (small tasks) or parallel disjoint waves (`swarm` / `san_swarm`) with Contract-First schemas.
5. **`verify`:** `verify_gate.sh` (fail-closed) + read-only `san-auditor` (`PASS | REWORK`). Zero testing theater.
6. **`ship`:** Check off verified tasks (`exit 0` only), archive roadmap (`archive_roadmap.sh`), update `CHANGELOG.md`, verify rollback `< 30s`.
7. **`handover`:** Build secret-scanned `/docs/*.md`, inline SVG diagrams, `HANDOVER.html` + `HANDOVER.pdf` (`render_handover.mjs`).

## 2. WORKER MATRIX (4 AGENTS, 3 READ-ONLY)

| Worker | Access | When to Use |
| :--- | :--- | :--- |
| `san-explorer` | Read-only (`sandbox`) | Codebase recon (`file:line`), `detect_context_probes.mjs`, 2+ options |
| `san-architect` | Read-only (`off`) | Pre-Mortem, Contract-First schemas, wave plans, diagram specs, ADR |
| `san-builder` | Write (`auto`) | Atomic implementation, real tests, DevOps, docs/handover, external skills |
| `san-auditor` | Read-only (`auto`) | Adversarial QA, OWASP/IDOR/secrets, test substance, DOM/PNG review |

## 3. GUARDRAILS & INTEROPERABILITY

- **External Skills & `/goal`:** Companion skills (e.g., `impeccable` for UI/UX) run untouched alongside `/san_ai` and inherit `PreToolUse` safety hooks and `san-auditor` verification.
- **Mechanical Hooks:** `session_start.mjs` (flow + external skills), `pre_invocation.mjs` (120k `/compact` alert), `pre_tool_guard.mjs` (Rules 1-5: test bypasses, tautologies/skips, incomplete archives, Lorem ipsum, hardcoded live secrets).
- **Rules (`.agents/rules/`):** `PROJECT.md` (`always_on`), `PRODUCT.md` (`model_decision`), `API.md` (`glob`).

{{SKILLS_LIST}}
