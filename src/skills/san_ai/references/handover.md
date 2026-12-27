# `/san_ai handover` — Staff & Engineering Handover Dossier (`.md`, SVG & `.pdf`)

Generate a factual, zero-secret, dual-audience handover package under `docs/` that cuts multi-day onboarding down to one structured dossier for both non-technical staff/leadership and incoming engineers/agents.

## Protocol
1. **Scan Local Truth & Propose Opt-In Probes:**
   ```bash
   node .agents/skills/san_ai/scripts/detect_context_probes.mjs --json
   ```
   Ask the user before running any read-only remote probe (`gh`, `ssh`, `wrangler`, `cloudflared`, `docker`, `flyctl`, `vercel`). Record only factual observed state — mark deferred items clearly as **Planned / Deferred**.
2. **Draft Clean `/docs/` Markdown Layers (Plain + Technical):**
   - `docs/PRODUCT_OVERVIEW.md`: executive summary, users, core flows, Active vs Deferred scope (readable by leadership/support).
   - `docs/ARCHITECTURE.md`: code boundaries, data model, contracts, state/error flows, tests.
   - `docs/INTEGRATIONS.md`: external APIs, webhooks, auth, queues, rate limits (env var NAMES only — never secret values).
   - `docs/INFRASTRUCTURE.md`: hosting, DNS/CDN, DB/cache, containers/workers, backups & restore status.
   - `docs/DEPLOYMENT_RUNBOOK.md`: CI/CD steps, rollback `< 30s`, health checks, common failure fixes.
3. **Add Explicit SVG Diagrams (`docs/diagrams/*.svg`):**
   Keep crisp, light-background, self-contained `.svg` diagrams (no external URLs or secrets) so GitHub renders them natively and `render_handover.mjs` embeds them inline.
4. **Fail-Closed Secret Scan + Compile HTML & PDF:**
   ```bash
   node .agents/skills/san_ai/scripts/render_handover.mjs --dir=docs
   ```
   - Aborts immediately with exit `1` and `[ERR_HANDOVER_SECRET]` if any `.md`, `.svg`, or `.txt` under `docs/` contains a live API key, private key header, or real database credential.
   - Outputs `docs/HANDOVER.html` with an auto-generated System Layer Coverage SVG + inline embedded `docs/diagrams/*.svg`.
   - Exports A4 `docs/HANDOVER.pdf` automatically when Playwright Chromium is installed (pass `--no-pdf` to skip PDF export in headless CI).
