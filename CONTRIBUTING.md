# Contributing to `san_ai_harness`

Thank you for helping improve `san_ai_harness`!

## Supported Platforms & Prerequisites

* **Platforms:** Linux and macOS natively. **Native Windows support is coming soon** — on Windows, please use **WSL2 (Ubuntu)** for now.
* **Runtime & Tools:**
  * Node.js `>= 18` (Node `20` and `22` tested in CI)
  * `bash`, `git`
  * `python3` with `PyYAML` (`python3-yaml` on Debian/Ubuntu)
* **Optional runtimes for full local validation:** `agy` (Google Antigravity CLI) and `opencode` (v2.3+). If absent (such as on CI runners), tests automatically skip runtime-specific checks cleanly.

## Development Workflow

1. Clone the repository and inspect the layout:
   * `src/cli/` — `san-harness` CLI and installer (`init`, `update`, `models`, `doctor`)
   * `src/hooks/` — Mechanical guardrails (`session_start.mjs`, `pre_invocation.mjs`, `pre_tool_guard.mjs`)
   * `src/opencode/` — Pure Node ESM OpenCode v2.3 plugin (`san_swarm`)
   * `src/agents/` — 8 native worker specs (including 3 read-only agents)
   * `src/skills/` — 17 imperative skill runbooks (`SKILL.md` <= 130 lines)
   * `src/shared/scripts/` — Single source of truth for the 4 shared skill scripts (`export_png.mjs`, `archive_roadmap.sh`, `svg_to_png.mjs`, `verify_tracking_and_seo.sh`)

2. **Shared script rule:** Always edit shared scripts in `src/shared/scripts/`, never only inside individual `src/skills/*/scripts/` directories, then run:
   ```bash
   npm run sync
   npm run sync:check
   ```

3. **Before opening a pull request:**
   * Ensure zero hardcoded personal paths (`/home/...`, `/Users/...`) or secrets exist in your diff.
   * Run all checks locally:
     ```bash
     npm run clean:pyc
     npm run sync:check
     npm run bench
     npm test
     npm pack --dry-run
     ```
   * Keep `README.md` / `README.en.md` links relative (no `file://` links).

## Commit & PR Guidelines

* Follow **Conventional Commits** (e.g., `feat(hooks): ...`, `fix(cli): ...`, `docs(readme): ...`, `test(v2): ...`).
* Include test coverage in `tests/` for any new CLI behavior or guardrail rule, and document user-facing changes under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md) and [CHANGELOG.en.md](CHANGELOG.en.md).
