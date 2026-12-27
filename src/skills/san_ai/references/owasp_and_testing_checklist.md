# OWASP, Test Substance & UI Verification Checklist (`/san_ai verify`)

## 1. Test Substance (Zero Mocking Theater)
- [ ] Tests execute real assertions against real domain code (no `expect(true).toBe(true)`, `assert True`, or mocked-out unit under test).
- [ ] Failure paths are tested: invalid input (`400`/`422`), unauthorized/cross-tenant access (`401`/`403`), and retry/idempotency behavior.
- [ ] No `--passWithNoTests`, `|| true`, `|| exit 0`, `--no-verify`, or unexplained `.skip`.

## 2. Security (OWASP & Secrets)
- [ ] **BOLA / IDOR:** Every resource read/write verifies caller ownership or role server-side.
- [ ] **Input & Mass Assignment:** Strict allowlist validation; unknown fields rejected.
- [ ] **Secrets:** Zero live API keys, private keys, or non-placeholder DB credentials in source files.
- [ ] **Error Handling:** No stack traces or raw SQL errors exposed to clients.
- [ ] **Dependencies:** No critical vulnerabilities ignored silently.

## 3. Architecture & UI Quality
- [ ] Modular files (`< 220` lines UI / `< 200` lines domain service) and zero circular imports.
- [ ] Web UI rendered and checked on desktop + mobile: zero horizontal overflow, real contrast, keyboard focus visible, and empty/loading/error states handled.
