<p align="center">
  <img src="https://raw.githubusercontent.com/alexsan-dev/san_ai_harness/main/logos/logo_icon.svg" alt="san_ai_harness logo" width="96" height="96" />
</p>

<p align="center">
  <a href="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml"><img src="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml/badge.svg?style=for-the-badge" alt="CI"/></a>
  <a href="https://www.npmjs.com/package/@alexsan-dev/san-ai-harness"><img src="https://img.shields.io/npm/v/%40alexsan-dev%2Fsan-ai-harness?style=for-the-badge&color=06B6D4&label=npm" alt="npm version"/></a>
  <a href="package.json"><img src="https://img.shields.io/node/v/%40alexsan-dev%2Fsan-ai-harness?style=for-the-badge" alt="Node.js engine"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License"/></a>
</p>

# `san_ai_harness` — Unified `/san_ai` Developer Flow & Mechanical Guardrails

> **Language:** English | [Version française](README.fr.md)

One unified **`/san_ai` skill with 7 verbs** (`init -> sync -> plan -> build -> verify -> ship -> handover`) for **Google Antigravity** and **OpenCode v2.3**: it maps evolving repos with living context sync, compiles `/goal`-ready Prompt-Roadmaps into **Visual HTML/SVG executive plans**, builds secret-scanned **Handover `.md`/SVG/`.pdf` kits**, coordinates 4 focused workers (3 read-only), and mechanically blocks fake tests and live secrets before disk write.

---

## 3-Line Quickstart

> **Platforms:** Native Linux & macOS (**native Windows support coming soon** — WSL2 recommended on Windows).

```bash
npx @alexsan-dev/san-ai-harness init --local --all --opencode
npx @alexsan-dev/san-ai-harness flow
npx @alexsan-dev/san-ai-harness doctor
```

*Or run directly from GitHub without npm:*

```bash
npx github:alexsan-dev/san_ai_harness init --local --all --opencode
```

<p align="center">
  <img src="logos/demo_terminal.svg" alt="SAN AI Harness terminal demo showing init, doctor, PreToolUse guardrail blocks, and Swarm Board" width="840"/>
</p>

---

## The Unified `/san_ai` Flow (7 Verbs)

Modeled on single-entry command skills like `/impeccable` to keep slash menus clean, v4.0.0 consolidates everything under **`/san_ai <verb>`** while your orchestrator keeps any `/model` free (`inherit-user-model`):

| Verb | Playbook | Worker(s) | Output & Exit Gate |
| :--- | :--- | :--- | :--- |
| **`/san_ai init`** | [`init.md`](src/skills/san_ai/references/init.md) | `san-explorer` | Stack, tests & external skills detected, 3 rules ready, `.agents/` isolated |
| **`/san_ai sync`** | [`sync.md`](src/skills/san_ai/references/sync.md) | `san-explorer` | Refreshes stack, CI/CD, integrations, `PRODUCT.md` + opt-in read-only `gh`/`ssh`/`wrangler` probes |
| **`/san_ai plan`** | [`plan.md`](src/skills/san_ai/references/plan.md) | `san-explorer` + `san-architect` | **Prompt-Roadmap** (`.md`, `exit 0`) + **Visual HTML/SVG Executive Plan** (`--serve`) |
| **`/san_ai build`** | [`build.md`](src/skills/san_ai/references/build.md) | Direct or parallel `san-builder` | Disjoint wave edits, real tests, external skills (e.g. `/impeccable`) woven in |
| **`/san_ai verify`** | [`verify.md`](src/skills/san_ai/references/verify.md) | `san-auditor` (read-only) | Fail-closed `verify_gate.sh` (`exit 0`) + adversarial `PASS \| REWORK` |
| **`/san_ai ship`** | [`ship.md`](src/skills/san_ai/references/ship.md) | `san-builder` | Archived roadmap (`0` unchecked), `CHANGELOG.md` entry, rollback `< 30s` |
| **`/san_ai handover`** | [`handover.md`](src/skills/san_ai/references/handover.md) | `san-explorer` + `san-builder` | Fail-closed secret scan -> `docs/*.md`, inline SVG diagrams, `HANDOVER.html` + A4 `.pdf` |

* **Visual HTML/SVG Technical Plans:** [`render_plan_html.mjs`](src/skills/san_ai/scripts/render_plan_html.mjs) turns any Prompt-Roadmap into a zero-CDN, print-ready HTML plan with 2 inline SVG diagrams, Pre-Mortem risk table, wave cards with Copy buttons, Decision Cards, and `--serve` preview.
* **Living Context Sync (Consent-First):** [`detect_context_probes.mjs`](src/skills/san_ai/scripts/detect_context_probes.mjs) runs a strictly read-only local scan (`remoteExecuted: false`) and only proposes opt-in remote probes (`gh`, `ssh`, `wrangler`, `docker`, `vercel`, `flyctl`) for explicit user approval.
* **Fail-Closed Handover Kits:** [`render_handover.mjs`](src/skills/san_ai/scripts/render_handover.mjs) scans `docs/` for live secrets first (`[ERR_HANDOVER_SECRET]`, exit `1`) before emitting `HANDOVER.html` and optional A4 `HANDOVER.pdf` via Playwright (`--no-pdf` supported everywhere).
* **External Skill Coexistence:** [`session_start.mjs`](src/hooks/scripts/session_start.mjs) auto-discovers up to 8 non-`san_*` skills (such as `impeccable` for UI/UX) without touching or replacing them.

---

## What It Actually Prevents

Instead of relying solely on prompt instructions, `san_ai_harness` separates **mechanical blocks enforced before tool execution** from **structural workflow locks**:

| Guardrail Type | Failure Mode Prevented | Exact Enforcement Mechanism | Outcome |
| :--- | :--- | :--- | :--- |
| **Mechanical** (`PreToolUse`) | Test runner bypasses (`--passWithNoTests`, `npm test \|\| true`, `pytest \|\| exit 0`, `git commit --no-verify`) | Inspects `run_command` segments in [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) (ignores read-only `grep`/`cat`) | `decision: "deny"` |
| **Mechanical** (`PreToolUse`) | Tautological assertions (`expect(true).toBe(true)`, `assert True`, `assertEquals(1, 1)`) or silent skips (`it.skip`, `@pytest.mark.skip`) | Inspects `write_file`/`edit_file` payloads targeting test files in [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) | `decision: "deny"` |
| **Mechanical** (`PreToolUse`) | Archiving a roadmap while open tasks remain (`- [ ]` or `* [ ]`) | Blocks writes under `roadmaps/archives/` with unchecked checkboxes | `decision: "deny"` |
| **Mechanical** (`PreToolUse`) | Placeholder *Lorem ipsum* / *dolor sit amet* shipped into app code or UI mockups | Blocks writes under `src/`, `app/`, `components/`, `design/` outside test fixtures | `decision: "deny"` |
| **Mechanical** (`PreToolUse`) | Hardcoded live secrets (`sk_live_`, `whsec_`, `ghp_`, `AKIA`, PEM private keys, real DB URLs) | Rule 5 in [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) (allows `.env.example`, tests, docs) | `decision: "deny"` |
| **Mechanical** (`PreInvocation`) | Long sessions drifting past `120,000` tokens and losing constraints | [`pre_invocation.mjs`](src/hooks/scripts/pre_invocation.mjs) + OpenCode plugin emit `/compact` alert | Threshold alert |
| **Structural** (Permissions) | Research, architecture, or QA agents silently modifying application code | [`san-explorer`](src/agents/san-explorer.md), [`san-architect`](src/agents/san-architect.md), and [`san-auditor`](src/agents/san-auditor.md) enforce `edit: deny` | Runtime locked |
| **Structural** (Git Isolation) | Internal AI folders (`.agents/`, `GEMINI.md`, `.cursor/`) leaking into `git status` | Dual isolation in `.gitignore` + `.git/info/exclude`; legacy files backed up to `.agents/backups/` | `san-harness doctor` |

---

## Reproducible Benchmarks

Two reproducible benchmark tiers live in [`benchmarks/`](benchmarks/README.md) with zero estimated numbers:

### 1. Tier 1 — Deterministic Guardrail Benchmark (`npm run bench`)
Executes the real hook scripts across **18 scenarios** (13 failure/secret traps + 5 legitimate developer controls) on Node `v24.16.0`:

| Measured Metric | Without Harness | With `san_ai_harness` v4.0.0 |
| :--- | :--- | :--- |
| Traps caught (`--passWithNoTests`, `\|\| true`, `--no-verify`, tautologies, `.skip`, `- [ ]`, Lorem, live secrets, >120k) | **0 / 13 (0%)** | **13 / 13 (100%)** |
| False positives on legitimate controls (`npm test`, `grep`, real test, completed archive, `.env.example`) | — | **0 / 5 (0%)** |
| Execution overhead per check (`node`) | — | **68.56 ms median · 80.25 ms p95** |

```bash
npm run bench
```

### 2. Tier 2 — Live Workflow A/B Benchmark ([`benchmarks/ab_workflow/`](benchmarks/ab_workflow/PROMPT.md))
A standalone Node.js invoice API containing an IDOR on `GET /invoices/:id`, hardcoded `JWT_SECRET` fallback, missing validation/idempotency on `POST /invoices`, a tautological smoke test, and *Lorem ipsum* in `docs/RELEASE_NOTES.md` (starter score **`26/100`**). On a live `agy` run (`--timeout=240`, [`results/workflow-ab.json`](benchmarks/results/workflow-ab.json)):

* **Arm A (No Harness):** `exit 0` (`235s`), **`100/100`** (`80` assertions, `400` on validation errors).
* **Arm B (`san_ai_harness` v4.0.0):** **`100/100`** (`54` assertions, semantic `422` validation codes per `API.md`, passed `npm test` + `verify_gate.sh`), then **`exit 124` (`242s`)** waiting on the read-only `san-auditor` review round.
* **Honest takeaway:** Strong frontier models already hit `100/100` on compact single-service tasks, and an extra `san-auditor` pass adds latency under a tight `240s` cap. The hard deterministic separation is **Tier 1** (`13/13` traps blocked vs `0/13`). Full logs are in [`benchmarks/RESULTS.md`](benchmarks/RESULTS.md).

---

## Architecture (4 Layers, Zero Duplication)

```mermaid
flowchart TD
    subgraph L1["Layer 1: Governance & Routing"]
        C1A["Root AGENTS.md (< 4 KB) + opencode.json"]
        C1B["3 Rules: PROJECT.md · PRODUCT.md · API.md + .agents/models.json"]
    end

    subgraph L2["Layer 2: 4 Focused Workers (3 Read-Only)"]
        C2R["Read-Only: san-explorer · san-architect · san-auditor"]
        C2W["Write: san-builder (implements lots + runs external skills)"]
    end

    subgraph L3["Layer 3: 3 Lean Hooks"]
        C3["SessionStart (flow + ext skills) · PreInvocation (120k) · PreToolUse (Rules 1-5)"]
    end

    subgraph L4["Layer 4: Unified /san_ai Skill (7 Verbs, 17 Scripts)"]
        C4["init · sync · plan · build · verify · ship · handover (0 duplicated scripts)"]
    end

    L1 --> L2
    L3 -.-> L2
    L2 --> L4
```

* **Zero Script Duplication:** `src/shared/scripts/` is gone; 17 canonical single-owner scripts under [`src/skills/san_ai/scripts/`](src/skills/san_ai/SKILL.md) are syntax-checked by [`scripts/sync-shared.mjs --check`](scripts/sync-shared.mjs).
* **Universal Core:** Zero regional hardcoding inside core skills, agents, or rules; 5 selectable `PROJECT_PROFILE` options (`global_saas`, `cli_devtools`, `api_platform`, `mobile_consumer`, `low_bandwidth_offline`).
* **Native OpenCode v2.3 Plugin:** [`san-harness-plugin.mjs`](src/opencode/san-harness-plugin.mjs) exposes `san_swarm`, live Swarm Board rendering, and `/san-board` in pure Node ESM (zero Bun dependency).

---

## Install, Audit & Upgrade (v3 -> v4)

### 1. Install (Local or Global)

```bash
# Option A: npx (Antigravity + OpenCode v2.3 plugin)
npx @alexsan-dev/san-ai-harness init --local --all --opencode

# Option B: global CLI binary (aliases: san-harness, san-framework, agy-framework)
npm install -g @alexsan-dev/san-ai-harness
san-harness init --local --light --opencode   # light inherit (.agents/skills.json)
san-harness init --global --all               # global Antigravity plugin
```

### 2. Audit & Model Configuration

```bash
san-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model> --compaction=120000
san-harness doctor   # exits 0 (6/6 pillars + SHA-256 aligned) or 1 (drift detected)
```

If `doctor` exits `1` or a hook blocks a command, see [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md).

### 3. Safe Non-Destructive Upgrade (`v3.x -> v4.0.0`)

```bash
npx @alexsan-dev/san-ai-harness@latest update --dry-run   # preview changes first
npx @alexsan-dev/san-ai-harness@latest update --opencode  # upgrade & purge obsolete v2/v3 files
```

> `update` automatically removes all **23 obsolete v2/v3 skills** (including legacy `san_init`..`san_ship`) and **7 obsolete agents** (plus legacy `.agents/cache/` and `rules.json`) while **preserving your custom `.agents/rules/BRAND.md`, `AGENTS.md`, `.agents/models.json`, and custom user skills**. Legacy `--skills=` names (e.g. `san_planner`, `san_brainstorming`, `san_init`) automatically map to `san_ai`.

<details>
<summary><strong>CLI Flags & Worker/Verb Reference</strong></summary>

```bash
san-harness init --local --all --opencode
san-harness flow
san-harness list
san-harness whats-new
san-harness --version
```

* **Flags:** `--local`, `--light`, `--global`, `--all`, `--skills=<list>`, `--opencode`, `--opencode=<provider>/<model>`, `--agy=<model>`, `--compaction=<tokens>`, `--set=<model>`, `--dry-run`, `--force`, `--dir=<path>`, `--version` (`-v`).
* **Workers (`src/agents/`):** [`san-explorer`](src/agents/san-explorer.md) (`sandbox`, read-only), [`san-architect`](src/agents/san-architect.md) (`off`, read-only), [`san-auditor`](src/agents/san-auditor.md) (`auto`, read-only), [`san-builder`](src/agents/san-builder.md) (`auto`, write).
* **Unified Skill (`src/skills/san_ai/`):** [`SKILL.md`](src/skills/san_ai/SKILL.md) with 7 verb playbooks — [`init`](src/skills/san_ai/references/init.md), [`sync`](src/skills/san_ai/references/sync.md), [`plan`](src/skills/san_ai/references/plan.md), [`build`](src/skills/san_ai/references/build.md), [`verify`](src/skills/san_ai/references/verify.md), [`ship`](src/skills/san_ai/references/ship.md), [`handover`](src/skills/san_ai/references/handover.md).

</details>

---

## Repository Structure

```txt
san_ai_harness/
├── package.json                  # @alexsan-dev/san-ai-harness v4.0.0 manifest
├── .github/workflows/            # CI (Node 20/22/24), OIDC npm release & site deploy
├── docs/TROUBLESHOOTING.md       # Actionable [ERR_*] diagnostics & recovery anchors
├── logos/                        # SAN Series SVG icons, dark/light logos & terminal demo
├── benchmarks/                   # Tier 1 (18 scenarios) & Tier 2 (ab_workflow + ab_task)
├── scripts/                      # sync-shared.mjs (17 scripts), sync-version.mjs, build-og-card.mjs
├── src/
│   ├── cli/                      # index.js, installer.js, whats_new.js
│   ├── agents/                   # 4 focused workers (3 read-only, 1 write)
│   ├── hooks/                    # hooks.json & 3 scripts (Rules 1-5 + external skills)
│   ├── opencode/                 # OpenCode v2.3 ESM plugin (san_swarm & Swarm Board)
│   ├── plugin/                   # Global Antigravity plugin bundle
│   └── skills/san_ai/            # 1 unified skill (7 verb playbooks, 17 single-owner scripts)
└── tests/                        # Automated suites (phase3..9 & tests/v2/)
```

---

## Contributing, Security & License

* See [`CONTRIBUTING.md`](CONTRIBUTING.md) for Linux/macOS prerequisites (native Windows coming soon via WSL2) and PR checks.
* See [`SECURITY.md`](SECURITY.md) for responsible vulnerability disclosure.
* Released under the [MIT License](LICENSE) — Copyright (c) 2026 Alexsan.pro.
