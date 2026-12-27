---
name: san_ai
description: "Unified SAN AI Harness v4.0 workflow router: /san_ai [init|sync|plan|build|verify|ship|handover] for repository bootstrap, living context sync, visual HTML/SVG technical plans & Prompt-Roadmaps, parallel builds, fail-closed verification, releases, and staff/agent handover dossiers."
---

# `/san_ai` — Unified Developer Flow Skill

One slash command replacing overlapping micro-skills. Run `/san_ai <verb>` for any stage of a repository's lifecycle while keeping your `/model` free (`inherit-user-model`) and leaving external specialist skills (such as `/impeccable` for UI/UX) completely untouched.

---

## Command Router

| Verb | Playbook | Primary Script(s) | Deliverable & Exit Gate |
| :--- | :--- | :--- | :--- |
| **`init`** | [references/init.md](references/init.md) | `detect_context_probes.mjs`, `git_ai_hygiene.sh` | 3 rules (`PROJECT`, `PRODUCT`, `API`), external skills mapped, `.agents/` isolated |
| **`sync`** | [references/sync.md](references/sync.md) | `detect_context_probes.mjs` (+ opt-in probes) | Refreshes evolved stack, UI, integrations, prod & deploy truth (zero secrets) |
| **`plan`** | [references/plan.md](references/plan.md) | `score_idea.py`, `validate_prompt_roadmap.mjs`, `render_plan_html.mjs` | Validated Prompt-Roadmap `.md` + standalone HTML/SVG technical plan (`--serve`) |
| **`build`** | [references/build.md](references/build.md) | `autonomous_slice_workflow.py` | Direct `Plan -> Execute` or parallel disjoint `swarm`/`san_swarm` waves |
| **`verify`** | [references/verify.md](references/verify.md) | `verify_gate.sh`, `parallel_audit_workflow.py`, `export_png.mjs` | Fail-closed gates (`exit 0`) + read-only `san-auditor` (`PASS \| REWORK`) |
| **`ship`** | [references/ship.md](references/ship.md) | `archive_roadmap.sh`, `changelog_helper.sh`, `infra_health_check.sh` | 100%-checked roadmap archived (SHA-256), `CHANGELOG.md`, rollback `< 30s` |
| **`handover`** | [references/handover.md](references/handover.md) | `detect_context_probes.mjs`, `render_handover.mjs` | Secret-scanned `/docs/*.md`, inline SVG diagrams, `HANDOVER.html` + `HANDOVER.pdf` |

---

## Core Routing Rules

1. **No Argument (`/san_ai`):** Read the active workspace briefly (`roadmaps/`, `.agents/rules/PROJECT.md`), then suggest the most relevant verb (`init`, `sync`, `plan`, `build`, `verify`, `ship`, or `handover`).
2. **External Skills First:** If `impeccable` or another specialist skill is installed, `/san_ai plan` embeds its commands inside wave prompts and `/san_ai build` invokes it directly instead of improvising generic UI replacements.
3. **Opt-In Remote Probes Only:** `detect_context_probes.mjs` inspects only local files and host CLI availability (`gh`, `ssh`, `wrangler`, `cloudflared`, `docker`). Never execute remote probes during `sync` or `handover` without explicit user consent.
4. **Zero Testing Theater & Zero Secrets:** Mechanical hooks (`pre_tool_guard.mjs` Rules 1–5) block `--passWithNoTests`, `|| true`, `--no-verify`, tautologies, silent `.skip`, Lorem ipsum, incomplete archives, and hardcoded live secrets/DB URLs before disk write.
5. **Workers (4 Focused, 3 Read-Only):** Route recon to `san-explorer`, Pre-Mortem & schemas to `san-architect`, implementation to `san-builder`, and adversarial QA/OWASP/DOM review to `san-auditor`.

---

## Shared References & Templates

- References: [socratic_and_scoring.md](references/socratic_and_scoring.md) · [owasp_and_testing_checklist.md](references/owasp_and_testing_checklist.md)
- Templates: [AGENTS_INDEX_TEMPLATE.md](templates/AGENTS_INDEX_TEMPLATE.md) · [GEMINI_INDEX_TEMPLATE.md](templates/GEMINI_INDEX_TEMPLATE.md) · [PROMPT_ROADMAP_TEMPLATE.md](templates/PROMPT_ROADMAP_TEMPLATE.md) · [CHANGELOG_TEMPLATE.md](templates/CHANGELOG_TEMPLATE.md)
- Rules: [PROJECT_TEMPLATE.md](templates/rules/PROJECT_TEMPLATE.md) · [PRODUCT_TEMPLATE.md](templates/rules/PRODUCT_TEMPLATE.md) · [API_TEMPLATE.md](templates/rules/API_TEMPLATE.md)
