# `/san_ai init` — Repository Bootstrap & Git Isolation

Initialize a repository once with durable rules, detected external skills, and reversible Git isolation.

## Protocol
1. **Read-Only Local Scan:** Run the local probe scanner (zero remote commands executed):
   ```bash
   node .agents/skills/san_ai/scripts/detect_context_probes.mjs --json
   ```
2. **Map Rules (`.agents/rules/`):** Populate only missing or template-default sections (never overwrite customized user rules):
   - `PROJECT.md` (`trigger: always_on`): stack, test commands, `PROJECT_PROFILE`, external skills, integrations/prod/deploy overview.
   - `PRODUCT.md` (`trigger: model_decision`): users, core purpose, invariants, scope limits.
   - `API.md` (`trigger: glob`): Contract-First envelope, transactions, idempotency, integration tests.
3. **External Skills First:** Record detected non-`san_*` skills (e.g. `impeccable`) in `PROJECT.md`. Never copy, modify, or delete them.
4. **Reversible Git Isolation:**
   ```bash
   bash .agents/skills/san_ai/scripts/git_ai_hygiene.sh
   ```
   Backs up legacy agent configs (`CLAUDE.md`, `.cursorrules`, `.cursor`, `.copilot`, `.windsurfrules`) into `.agents/backups/legacy-ai-configs/<timestamp>/` and keeps root `AGENTS.md` untouched and committable.
5. **Verify:** Run `san-harness doctor` (expect `6/6` green) and suggest `/san_ai plan` or `/san_ai build`.
