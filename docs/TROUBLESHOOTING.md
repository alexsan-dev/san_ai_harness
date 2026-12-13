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
