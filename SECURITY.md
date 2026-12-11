# Security Policy

## Supported Versions

Security fixes apply to the active major release line:

| Version | Supported |
| :--- | :--- |
| `3.x` | Yes |
| `< 3.0` | No (please upgrade via `san-harness update`) |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities in hook bypasses, shell script execution, or file-system isolation.

Report vulnerabilities privately via:
* **GitHub Security Advisories:** [Open a private advisory](https://github.com/alexsan-dev/san_ai_harness/security/advisories/new)
* **Email:** `Alexsandev@outlook.fr`

Include reproduction steps, affected script or hook path (e.g., [`src/hooks/scripts/pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs)), and expected vs actual behavior. You can expect an acknowledgment within **72 hours**.

## Security Scope

Key security boundaries maintained in this repository:
* **Lifecycle guardrails:** [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) fails closed to `ask` (never `allow`) and denies prohibited test bypasses, unfinished roadmap archival, and placeholder text injections.
* **Read-only agent boundaries:** [`san-researcher.md`](src/agents/san-researcher.md), [`san-architect.md`](src/agents/san-architect.md), and [`san-qa-auditor.md`](src/agents/san-qa-auditor.md) prohibit file modification tools (`edit: deny`).
* **Local isolation:** `.agents/` artifacts are excluded from Git tracking via `.gitignore` and `.git/info/exclude`, with reversible backups stored in `.agents/backups/`.
