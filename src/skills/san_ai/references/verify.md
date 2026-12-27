# `/san_ai verify` — Fail-Closed Gates & Adversarial Audit

Prove changes work before declaring completion. Zero self-certification, zero Testing Theater.

## Protocol
1. **Stage 1 — Deterministic Fail-Closed Runner:**
   ```bash
   bash .agents/skills/san_ai/scripts/verify_gate.sh
   ```
   Runs repo-applicable checks (`qa_security_gate.sh`, `backend_quality_gate.sh`, `front_quality_gate.sh`, `e2e_verification_gate.sh`). Never bypass with `--passWithNoTests`, `|| true`, or `--no-verify`.
2. **Stage 2 — Read-Only Adversarial Audit (`san-auditor`):**
   Review [owasp_and_testing_checklist.md](owasp_and_testing_checklist.md) and inspect:
   - Test substance (zero tautologies, zero silent skips, zero mocked domain invariants)
   - Security (OWASP, BOLA/IDOR, input validation, zero hardcoded live secrets or raw stack traces)
   - Modularity & Contract-First alignment
   - Rendered UI/DOM via `export_png.mjs --audit-dom` and `read_file` on real PNG captures when UI files changed
   - Optional parallel fan-out: `python3 .agents/skills/san_ai/scripts/parallel_audit_workflow.py --self-test`
3. **Binary Verdict:** `PASS` (proceed to `/san_ai ship`) or `REWORK` (fix every `BLOCKING` finding, re-run verification, max 3 rounds).
