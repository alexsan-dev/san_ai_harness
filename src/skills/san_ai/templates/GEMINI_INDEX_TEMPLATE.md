# SAN AI HARNESS v4.0 — WORKFLOW & ROUTING (`GEMINI.md`)

> **Unified `/san_ai` Edition:** Your orchestrator keeps any `/model` you choose (`inherit-user-model`). Use direct `Plan -> Execute` for small, single-layer tasks; use parallel `swarm` (Antigravity) or `san_swarm` (OpenCode V2.3) via `.agents/models.json` for multi-layer waves, audits, and refactors.

---

## 1. UNIFIED `/san_ai` FLOW (7 VERBS)

| Verb | Worker(s) | Output & Exit Gate |
| :--- | :--- | :--- |
| **`/san_ai init`** | `san-explorer` | Stack/external skills detected, 3 rules ready, `.agents/` git-isolated |
| **`/san_ai sync`** | `san-explorer` | Evolving stack/integrations/prod/deploy context updated (opt-in remote probes only) |
| **`/san_ai plan`** | `san-explorer` + `san-architect` | Validated **Prompt-Roadmap** (`.md`) + **Visual HTML/SVG Plan** (`render_plan_html.mjs`) |
| **`/san_ai build`** | Direct or parallel `san-builder` | Contract-First code + real tests, disjoint file ownership, external skills woven |
| **`/san_ai verify`** | `san-auditor` (read-only) | `verify_gate.sh` (`exit 0`) + adversarial `PASS` verdict (max 3 rework rounds) |
| **`/san_ai ship`** | `san-builder` | Archived roadmap (`0` unchecked), Keep a Changelog entry, rollback `< 30s` check |
| **`/san_ai handover`** | `san-explorer` + `san-builder` | Secret-scanned `/docs/*.md`, inline SVG diagrams, `HANDOVER.html` + `HANDOVER.pdf` |

---

## 2. EXTERNAL SKILLS, `/goal` & CONTEXT HYGIENE

- **External Skills First:** If `impeccable` or another specialist skill is installed, `/san_ai plan` embeds its commands inside roadmap prompts and `/san_ai build` executes them directly instead of improvising generic replacements.
- **Prompt-Roadmaps + Visual Plans:** Run waves individually via copy-paste prompts, hand the whole `.md` to `/goal`, or preview the HTML/SVG plan in your browser (`render_plan_html.mjs --serve`).
- **Context Hygiene:** No AST cache files. Run `/compact` when `pre_invocation.mjs` signals `>= 120k` tokens.

---

## 3. DUAL-HARNESS EXECUTION (`.agents/models.json`)

- **Antigravity (`agy`):** `swarm(action: "add", model: "<agy.executor>", ...)` for parallel waves and read-only audits.
- **OpenCode V2.3 (`opencode`):** `san_swarm(action: "dispatch", ...)` (live Swarm Board) or `subagent({ agent: "san-..." })` bound to `<opencode.executor>`.
- **Configure workers:** `san-harness models --agy=<worker-model> --opencode=<provider>/<worker-model> --compaction=120000`

---

## 4. MECHANICAL HOOKS & ZERO TESTING THEATER

- **`pre_tool_guard.mjs`** blocks before disk write: `--passWithNoTests`, `git commit/push --no-verify`, test failure swallowing (`|| true` / `|| exit 0`), tautological assertions, silent `.skip`, placeholder `Lorem ipsum`, archiving incomplete roadmaps, and hardcoded live secrets/DB credentials.
- **Rule:** Never check off `- [x]` without an executed command returning `exit 0`.

---

## 5. REPOSITORY STRUCTURE

- **Rules (`.agents/rules/`):** `PROJECT.md` (`always_on`), `PRODUCT.md` (`model_decision`), `API.md` (`glob`).
- **Active Roadmaps & Visual Plans:** `roadmaps/*.md` and `design/plans/*.html` (archived roadmaps in `roadmaps/archives/`).
- **Handover Dossier:** `docs/*.md`, `docs/diagrams/*.svg`, `docs/HANDOVER.html`, `docs/HANDOVER.pdf`.
- **Release History:** `CHANGELOG.md` (Keep a Changelog 1.1.0, English).
