# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Pure static HTML/CSS/JS inside `site/` (zero npm runtime dependencies, deployable to any static host, VPS Nginx, GitHub Pages, or Cloudflare Pages).

## Users

Software developers (Linux, macOS, and Windows via WSL2) using **Google Antigravity** (`agy`) and/or **OpenCode v2.3** daily on production repositories who want repeatable workflows, `/goal`-ready Prompt-Roadmaps, coexistence with specialist external skills (such as `impeccable`), and hard mechanical guards against fake tests, premature roadmap archives, context drift, and leaked live secrets.

## Product Purpose

`san_ai_harness` (`@alexsan-dev/san-ai-harness`, v4.0.0 — Unified `/san_ai` Edition, open-source MIT by Alexsan.pro) is a lightweight CLI-installed execution harness (`npx @alexsan-dev/san-ai-harness init`) organized around **1 unified `/san_ai` skill with 7 verbs** (`init -> sync -> plan -> build -> verify -> ship -> handover`). It pairs Living Context Sync (read-only local scan + opt-in remote probes), Visual HTML/SVG executive plans, fail-closed Handover `.md`/SVG/`.pdf` kits, Prompt-Roadmaps, and external skill interoperability with 4 focused workers (3 read-only), 3 lean hooks (Rules 1–5 + 120k compaction), and 3 canonical English project rules. Success on `site/` means a skeptical engineer understands the 7-verb `/san_ai` workflow in seconds, tests the real guardrail simulator, sees honest measured benchmarks (including limitations), and copies the right `npx` command (`init`, `flow`, `doctor`, `update --dry-run`).

## Positioning

Unlike prompt-only checklists or bloated AST caches, `san_ai_harness` v4.0.0 separates **6 mechanical blocks enforced before disk write / tool execution** (`PreToolUse` Rules 1–5: test shortcuts, tautologies/skips, incomplete roadmap archives, placeholder copy, live secrets/real DB URLs; `PreInvocation`: 120k `/compact` alert) from **2 structural locks** (`edit: deny` on 3 read-only workers and dual Git isolation) — while letting your orchestrator keep any `/model` free (`inherit-user-model`) and leaving companion external skills like `impeccable` completely untouched.

## Operating Context

- **Environments:** Linux and macOS natively (**native Windows support coming soon** — WSL2 recommended), Node.js `>= 18`, Git, Google Antigravity CLI (`agy`), and OpenCode v2.3 (pure Node ESM plugin, zero Bun dependency).
- **Daily CLI rituals:** `npx @alexsan-dev/san-ai-harness init --local --all --opencode`, `flow`, `models`, `doctor` (`exit 0` / `exit 1` with SHA-256 checks), `update --dry-run` / `update --opencode`, `npm run bench`.
- **Languages:** **English-first** default (`lang="en"`) with full **EN | FR** parity on the landing page.

## Capabilities and Constraints

- **Verified v4.0.0 scope:** 1 unified `/san_ai` skill with 7 verbs (`init`, `sync`, `plan`, `build`, `verify`, `ship`, `handover`), 4 workers (3 read-only: `san-explorer`, `san-architect`, `san-auditor`; 1 write: `san-builder`), 3 hooks (`session_start.mjs`, `pre_invocation.mjs`, `pre_tool_guard.mjs`), 3 rules (`PROJECT.md`, `PRODUCT.md`, `API.md`), 17 canonical single-owner scripts (zero `src/shared/` duplication, incl. `detect_context_probes.mjs`, `render_plan_html.mjs`, and fail-closed `render_handover.mjs`), OpenCode `san_swarm` plugin + `/san-board`, external skill auto-discovery (up to 8), and reversible `.agents/backups/` coexistence.
- **Technical constraints:** `site/` must stay pure static HTML/CSS/JS with zero npm dependencies or build step; excluded from the npm tarball (`package.json#files`).
- **Truthfulness constraints:** Zero fabricated testimonials, logos, stars, or downloads. Keep native Windows framed as coming soon (WSL2 recommended). Report exact measured Tier 1 and Tier 2 numbers honestly.

## Brand Commitments

- **Official name:** `san_ai_harness` (npm `@alexsan-dev/san-ai-harness`, binary `san-harness`, publisher `Alexsan.pro`, open-source `san_*` series).
- **Visual identity (`logos/LOGO.md`):** Preserve the `160x160` 8px-grid SAN Series geometric chassis SVG, `45°` chamfers, central Signal Orange bar (`#F97316` dark / `#EA580C` light), `8x8` center cutout, and underscored wordmark `san_ai_harness`.
- **Voice:** Direct, engineer-to-engineer, transparent about tradeoffs.

## Evidence on Hand

- **Tier 1 deterministic benchmark (`npm run bench`, `benchmarks/results/guardrail-benchmark.json`, Node `v24.16.0`, `2026-12-27`):** 18 scenarios — **13/13 (100%)** traps caught vs **0/13 (0%)** without harness, **0/5 (0%)** false positives, **68.56 ms median · 80.25 ms p95**.
- **Tier 2 live workflow A/B (`benchmarks/ab_workflow/`, `benchmarks/results/workflow-ab.json`, `agy`, `--timeout=240`):** Vulnerable Node.js invoice API (starter baseline **26/100**) — Arm A (no harness) **100/100** (`exit 0`, `235s`, `80` assertions) vs Arm B (`san_ai_harness` v4.0.0) **100/100** (`54` assertions, semantic `422` validation per `API.md`, `npm test` + `verify_gate.sh` passed, `exit 124` at `242s` awaiting `san-auditor`).

## Product Principles

1. **Mechanical proof before promises.**
2. **Radical honesty about tradeoffs** (including the `240s` `san-auditor` timeout observed in Tier 2).
3. **Zero-friction adoption & safe v3 -> v4 migration** (`update --dry-run`, `doctor` recovery links).
4. **Composable with external skills** (`impeccable`, `/goal`, zero vendor lock-in).
5. **Authentic EN | FR parity** defaulting to English.

## Accessibility & Inclusion

WCAG AA contrast across all text/surface pairs (3-tier Signal Orange `#EA580C` graphics / `#C2410C` text on white / `#F97316` on dark), full WAI-ARIA APG keyboard navigation on tabs, `>= 44px` mobile touch targets, non-overridden `:focus-visible` outlines, verified clipboard feedback, and `prefers-reduced-motion: reduce`.
