# Troubleshooting & Actionable Diagnostics — `san_ai_harness`

> Remediation index for every `[ERR_*]` diagnostic emitted by the CLI, hooks, scripts and GitHub Actions. French mirror: see [README.fr.md](../README.fr.md).

---

## Operating Systems & Runtimes

<a id="err-windows-unsupported"></a>
### `[ERR_WINDOWS_UNSUPPORTED]` Native Windows Execution Not Supported Yet
- **Symptom:** Hook wrappers or POSIX shell scripts fail on native Windows (`win32`).
- **Cause:** Native Windows support is coming soon; the current release targets Linux and macOS natively.
- **Fix:** Run inside **WSL2 (Ubuntu 22.04+ / Debian 12+)** and re-run your command from the WSL filesystem (`~/projects/...`).

<a id="err-node-version"></a>
### `[ERR_NODE_VERSION]` Unsupported Node.js Version
- **Symptom:** The CLI exits at startup with syntax errors.
- **Cause:** Node.js is older than `engines.node` (`>=18`) in [package.json](../package.json).
- **Fix:** `nvm install 22 && nvm use 22`, then check with `node -v`.

---

## CLI & Harness Installation

<a id="err-unknown-command"></a>
### `[ERR_UNKNOWN_COMMAND]` Unknown CLI Command
- **Symptom:** `san-harness <cmd>` prints an unknown command error.
- **Cause:** Typo, or the installed package is older than the documented command.
- **Fix:** Run `npx @alexsan-dev/san-ai-harness@latest --help` and compare with the [README](../README.md#3-line-quickstart).

<a id="err-doctor-failed"></a>
### `[ERR_DOCTOR_FAILED]` `doctor` Reports Failing Checks
- **Symptom:** `san-harness doctor` exits with code `1`.
- **Cause:** Missing hooks, agents, skills, or a harness version that differs from the installed package.
- **Fix:** Re-run the installer to repair the install, then re-check:
  ```bash
  npx @alexsan-dev/san-ai-harness@latest init --local --all --opencode
  npx @alexsan-dev/san-ai-harness doctor
  ```

<a id="err-fatal"></a>
### `[ERR_FATAL]` Unhandled CLI Error
- **Symptom:** The CLI prints a fatal error and exits with code `1`.
- **Cause:** Unexpected runtime error (permissions, missing target directory, corrupted config).
- **Fix:** Re-run with `DEBUG=1` to print the stack trace, then open an issue with the output: <https://github.com/alexsan-dev/san_ai_harness/issues>.

---

## CI/CD & Publishing

<a id="err-ci-missing-secret"></a>
### `[ERR_CI_MISSING_SECRET]` Missing GitHub Actions Secret or Variable
- **Symptom:** A workflow fails with a missing secret or variable.
- **Cause:** The key is not defined in the repository settings.
- **Fix:** **Settings → Secrets and variables → Actions**, create the key named in the log, then re-run the workflow.

<a id="err-npm-oidc-publish"></a>
### `[ERR_NPM_OIDC_PUBLISH]` npm OIDC Trusted Publishing Failed
- **Symptom:** `npm publish` returns `404 Not Found` or `ENEEDAUTH` inside GitHub Actions.
- **Cause:** Missing `id-token: write`, npm CLI `< 11.5.1` (Node `< 24`), or a Trusted Publisher filename mismatch on npmjs.com.
- **Fix:** Run the release job on Node 24+ with `permissions: { contents: read, id-token: write }`, and point the npm Trusted Publisher at the exact [release.yml](../.github/workflows/release.yml) filename.

---

## Repository Sync & Landing Page Scripts

<a id="err-version-sync"></a>
### `[ERR_VERSION_SYNC]` Version Manifest Drift
- **Symptom:** `node scripts/sync-version.mjs --check` exits with code `1` reporting a mismatch between `package.json`, `src/plugin/plugin.json`, `src/opencode/package.json`, `site/index.html`, or a `--tag=v*` release tag.
- **Cause:** A version bump updated only one manifest or a Git tag does not match `package.json`.
- **Fix:** Run `node scripts/sync-version.mjs` to synchronize all manifests, verify with `npm run version:check`, and make sure any release tag matches `v<package.json version>`.

<a id="err-shared-sync"></a>
### `[ERR_SHARED_SYNC]` Canonical Scripts Verification Failed
- **Symptom:** `npm run sync:check` exits with code `1` reporting missing, non-executable, duplicated, or syntactically invalid scripts under `src/skills/san_ai/scripts/`, or a leftover `src/shared/` directory.
- **Cause:** One of the 17 canonical single-owner scripts under `src/skills/san_ai/scripts/` is missing `+x`, has a syntax error, shares a basename with another script, or legacy `src/shared/` was re-introduced.
- **Fix:** Remove any legacy `src/shared/` directory, fix syntax issues reported in stderr, run `npm run sync` (marks all 17 scripts executable and syntax-checks them), then verify with `npm run sync:check`.

<a id="err-site-deploy"></a>
### `[ERR_SITE_DEPLOY]` Landing Page Deployment Failed
- **Symptom:** `scripts/deploy-site.sh` exits with a non-zero code during pre-flight validation, SSH setup, or remote sync.
- **Cause:** Missing static asset in `site/`, missing `rsync`/`ssh`, missing or invalid `DEPLOY_*` environment variable, unreadable SSH key/`known_hosts` file, or unsafe `DEPLOY_REMOTE_PATH`.
- **Fix:** Check `bash scripts/deploy-site.sh --help`, populate required variables in `.env.deploy` (local) or GitHub Secrets (CI), and run `npm run site:deploy:dry` to verify before deploying.

<a id="err-og-build"></a>
### `[ERR_OG_BUILD]` Open Graph Card Build Failed
- **Symptom:** `npm run site:og` (`scripts/build-og-card.mjs`) exits with code `1`.
- **Cause:** Playwright / Chromium is unavailable, required Google Fonts could not load, or the rendered PNG did not match `1200x630`.
- **Fix:** Run `npx --yes playwright install chromium`, ensure outbound access to `fonts.googleapis.com`, and re-run `npm run site:og`.

---

## Hooks, Roadmaps & Quality Gates

<a id="err-guard-denied"></a>
### `[ERR_GUARD_DENIED]` Mechanical Pre-Tool Guard Blocked Operation
- **Symptom:** `src/hooks/scripts/pre_tool_guard.mjs` returns `decision: "deny"` with a `[SAN HARNESS GUARD]` message.
- **Cause:** The attempted action violated a mechanical invariant: `--passWithNoTests`, `git commit/push --no-verify`, swallowing test failures (`|| true` / `|| exit 0`), archiving a roadmap with unchecked `- [ ]` tasks, injecting `Lorem ipsum` into source/design files, adding tautological / silently skipped tests, or writing hardcoded live API keys, private keys, or real DB URLs (Rule 5).
- **Fix:** Fix the underlying code, test, secret reference (use `.env` / placeholders), or roadmap checklist item instead of bypassing the guard, then retry the tool call.

<a id="err-roadmap-archive"></a>
### `[ERR_ROADMAP_ARCHIVE]` Roadmap Archive Blocked
- **Symptom:** `archive_roadmap.sh` exits with code `1` and refuses to move the roadmap file into `roadmaps/archives/`.
- **Cause:** Invalid CLI argument, missing roadmap file, zero completed `- [x]` tasks, or remaining unchecked `- [ ]` tasks.
- **Fix:** Complete or explicitly remove every unchecked task (`- [ ]`), verify at least one `- [x]` task exists, and run `bash .agents/skills/san_ai/scripts/archive_roadmap.sh <path/to/roadmap.md>`.

<a id="err-prompt-roadmap"></a>
### `[ERR_PROMPT_ROADMAP]` Invalid Prompt-Roadmap Structure
- **Symptom:** `validate_prompt_roadmap.mjs` exits with code `1` listing missing sections.
- **Cause:** The roadmap lacks a Baseline/Scope section, Pre-Mortem risk analysis, `- [ ]`/`- [x]` checkboxes, copy-pasteable prompt block(s), explicit exit gates, or disjoint `Owned files` declarations for parallel waves.
- **Fix:** Compare against `.agents/skills/san_ai/templates/PROMPT_ROADMAP_TEMPLATE.md`, add the missing sections reported in stderr, and re-run `node .agents/skills/san_ai/scripts/validate_prompt_roadmap.mjs <path/to/roadmap.md>`.

<a id="err-plan-render"></a>
### `[ERR_PLAN_RENDER]` Visual HTML/SVG Plan Rendering Failed
- **Symptom:** `render_plan_html.mjs` exits with code `1` with `[ERR_PLAN_RENDER]`.
- **Cause:** Missing or invalid positional Prompt-Roadmap `.md` file, unwritable `--out=<file.html>` path, invalid `--port=<num>` flag, or `--pdf` requested when Playwright/Chromium is unavailable.
- **Fix:** Validate the roadmap first with `node .agents/skills/san_ai/scripts/validate_prompt_roadmap.mjs <roadmap.md>`, check output directory permissions, and omit `--pdf` (or install Playwright/Chromium: `npx playwright install chromium`) before re-running `node .agents/skills/san_ai/scripts/render_plan_html.mjs <roadmap.md> --out=<file.html>`.

<a id="err-handover-secret"></a>
### `[ERR_HANDOVER_SECRET]` Handover Bundle Blocked by Detected Secret
- **Symptom:** `render_handover.mjs` exits with code `1` with `[ERR_HANDOVER_SECRET]` and refuses to emit `HANDOVER.html` or `HANDOVER.pdf`.
- **Cause:** A live API key, private key (`PEM`), bearer token, or real credentialed database URL was detected inside `docs/` (or inline SVG diagrams) during the fail-closed pre-render scan.
- **Fix:** Replace the real credential with a redacted placeholder (e.g., `<API_KEY>`, `postgres://user:password@localhost:5432/db`), rotate any leaked live key, and re-run `node .agents/skills/san_ai/scripts/render_handover.mjs --dir=<docs_dir>`.

<a id="err-quality-gate"></a>
### `[ERR_QUALITY_GATE]` Fail-Closed Quality Gate Rejected
- **Symptom:** `verify_gate.sh`, `backend_quality_gate.sh`, `front_quality_gate.sh`, `qa_security_gate.sh`, or `e2e_verification_gate.sh` exits with code `1`.
- **Cause:** Unrecognized stack, zero real checks/tests executed (`TESTS_FOUND=0`, `TOTAL_CHECKS == 0`, `CHECKS_RUN == 0`, `STATIC_ONLY_UNVERIFIED`), hardcoded secrets/database credentials, type/lint/test failures, unsafe `useEffect` leaks or `async` callbacks, or critical dependency audit vulnerabilities.
- **Fix:** Resolve the failing check or add a real executable test suite reported in stderr, then re-run the gate until it exits `0`.

---

## Skill Audits & Utility Scripts

<a id="err-asset-export"></a>
### `[ERR_ASSET_EXPORT]` PNG/SVG Asset Export Failed
- **Symptom:** `export_png.mjs` or `svg_to_png.mjs` exits with code `1` or `2`.
- **Cause:** Missing `--input`/`--url`/`--dir` target, missing `playwright` / Chromium or `sharp`, unreadable source SVG, or horizontal DOM overflow under `--strict-dom`.
- **Fix:** Verify the input path, install the missing dependency (`pnpm add -D playwright && npx playwright install chromium` or `pnpm add -D sharp`), and fix any reported DOM overflow before re-running.

<a id="err-seo-audit"></a>
### `[ERR_SEO_AUDIT]` Tracking & SEO Audit Failed
- **Symptom:** `verify_tracking_and_seo.sh` exits with code `1`.
- **Cause:** Missing `index.html` in the static directory, empty/unreachable HTML response, or failing SEO/tracking metadata checks.
- **Fix:** Pass a valid reachable URL or static build folder containing `index.html`, then address every reported SEO/tracking error and re-run.

<a id="err-copy-audit"></a>
### `[ERR_COPY_AUDIT]` Copywriting / Lorem / Length Audit Failed
- **Symptom:** `check_lorem.sh` or `validate_copy_length.mjs` exits with code `1`.
- **Cause:** Invalid CLI option, missing target directory, placeholder `Lorem ipsum` copy in app/design files, or store copy exceeding Apple/Google character limits.
- **Fix:** Pass a valid target directory, replace placeholder copy with real production text, and shorten any field exceeding store limits before re-running.

<a id="err-tokens-audit"></a>
### `[ERR_TOKENS_AUDIT]` Design Tokens / WCAG / Magic Values Audit Failed
- **Symptom:** `audit_magic_values.sh` or `build_tokens.mjs` exits with code `1`.
- **Cause:** Invalid `--format` option, missing directory or `BRAND.md` input file, hardcoded magic color/spacing values, or color pairs failing WCAG contrast ratios.
- **Fix:** Point `--input` to a valid `BRAND.md`, adjust failing colors to meet contrast thresholds, refactor hardcoded values to design tokens, and re-run `build_tokens.mjs`.

<a id="err-script-usage"></a>
### `[ERR_SCRIPT_USAGE]` Skill Script Invalid Arguments or Environment
- **Symptom:** A skill script (`detect_context_probes.mjs`, `changelog_helper.sh`, `git_ai_hygiene.sh`, `infra_health_check.sh`, or `score_idea.py`) exits with a non-zero code.
- **Cause:** Missing/unknown CLI flags or arguments, missing runtime dependency (`python3`/`node`), running outside a Git repository, score below threshold/veto, or critical infrastructure check failure.
- **Fix:** Re-run the script with `--help` to verify arguments, satisfy any missing prerequisite listed in stderr, and resolve the reported validation or health issue.
