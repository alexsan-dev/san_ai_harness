# Contributing to `san_ai_harness`

Thank you for helping improve `san_ai_harness`!

## Supported Platforms & Prerequisites

* **Platforms:** Linux and macOS natively. **Native Windows support is coming soon** — on Windows, please use **WSL2 (Ubuntu)** for now.
* **Runtime & Tools:**
  * Node.js `>= 18` (Node `20`, `22`, and `24` tested in CI)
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
     npm run version:check
     npm run bench
     npm test
     npm pack --dry-run
     ```
   * Keep `README.md` / `README.en.md` links relative (no `file://` links).

## Commit & PR Guidelines

* Follow **Conventional Commits** (e.g., `feat(hooks): ...`, `fix(cli): ...`, `docs(readme): ...`, `test(v2): ...`).
* Include test coverage in `tests/` for any new CLI behavior or guardrail rule, and document user-facing changes under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md) and [CHANGELOG.en.md](CHANGELOG.en.md).

## Release Process (Maintainers)

Releases to npm (`@alexsan-dev/san-ai-harness`) and GitHub Releases are automated via [`.github/workflows/release.yml`](.github/workflows/release.yml) whenever a `v*.*.*` tag is pushed.

### One-Time Platform Setup

1. **npmjs.com (OIDC Trusted Publishing — recommended, zero long-lived token):**
   * Open **Package Settings → Publishing access / Trusted Publishers** for `@alexsan-dev/san-ai-harness` on `npmjs.com`.
   * Add a **GitHub Actions** trusted publisher with:
     * **Organization or user:** `alexsan-dev`
     * **Repository:** `san_ai_harness`
     * **Workflow filename:** `release.yml`
     * **Environment:** *(leave empty)*
   * Optionally set publishing access to *"Require two-factor authentication and disallow tokens"*.
   * *(Fallback only: if not using OIDC, add an `NPM_TOKEN` automation secret in GitHub repository secrets.)*
2. **GitHub:**
   * `release.yml` declares `permissions: { contents: write, id-token: write }`, so both OIDC npm publishing and `gh release create` work out of the box.
   * Optionally enable branch protection on `main` (require `CI` status check) and a tag ruleset protecting `v*.*.*`.

### Publishing a New Release

1. Update `CHANGELOG.md` and `CHANGELOG.en.md` (promote `[Unreleased]` entries to `[X.Y.Z]`), plus `src/cli/whats_new.js` for minor/major releases, and commit those changes on `main`.
2. Bump the version, auto-sync `src/plugin/plugin.json` & `src/opencode/package.json`, and create the git tag:
   ```bash
   npm version patch   # or: minor | major
   ```
   For a prerelease (published under npm `@next` without moving `@latest`):
   ```bash
   npm version prerelease --preid=beta
   ```
3. Push `main` and the new tag together:
   ```bash
   git push origin main --follow-tags
   ```
   GitHub Actions verifies tag/manifest parity, runs `sync:check`, `npm run bench`, `npm test`, and `npm pack --dry-run`, publishes to npm with `--provenance`, and creates the corresponding GitHub Release.

## Landing Page Deployment (VPS)

The standalone static landing page in `site/` is deployed automatically via [`.github/workflows/deploy-site.yml`](.github/workflows/deploy-site.yml) whenever commits modifying `site/**` are pushed to `main`:

* **Script:** [`scripts/deploy-site.sh`](scripts/deploy-site.sh) (`npm run site:deploy:dry` / `npm run site:deploy`, optional local `.env.deploy` ignored by Git).
* **Share Card (`1200×630`):** Regenerate [`site/og-card.png`](site/og-card.png) with `npm run site:og`. When `DEPLOY_SITE_URL` is configured, `deploy-site.sh` stages `site/` and automatically rewrites `og:image`, `twitter:image`, `og:url`, and `<link rel="canonical">` to your domain without modifying tracked files.
* **Required GitHub Secrets:** `DEPLOY_SSH_HOST`, `DEPLOY_SSH_USER`, `DEPLOY_SSH_KEY`, `DEPLOY_REMOTE_PATH` (plus optional `DEPLOY_SSH_PORT`, `DEPLOY_SSH_KNOWN_HOSTS`, `DEPLOY_SITE_URL`).
