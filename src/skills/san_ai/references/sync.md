# `/san_ai sync` — Living Context Refresh (Code, Integrations, Prod & Deploy)

Keep `.agents/rules/*` and `PRODUCT.md` accurate as a codebase grows and evolves across UI, architecture, backend choices, third-party integrations, production topology, and deployment pipelines.

## Protocol
1. **Local Drift Scan (Read-Only):**
   ```bash
   node .agents/skills/san_ai/scripts/detect_context_probes.mjs --json
   ```
   Compare observed manifests, CI workflows, Docker/Nginx/Cloudflare configs, Impeccable artifacts (`PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/`), and external skills against `.agents/rules/PROJECT.md` and `PRODUCT.md`.
2. **Opt-In Remote Probes (Arbitrage Required):**
   If `optInRemoteProbes` lists available CLIs (`gh`, `ssh`, `wrangler`, `cloudflared`, `docker`, `flyctl`, `vercel`), **stop and ask the user** which read-only probes to execute (or skip to local-only sync). Never run remote SSH/API commands silently and never dump secrets, tokens, or `.env` values.
3. **Reconcile Truth Non-Destructively:**
   - Update only stale factual sections inside `.agents/rules/PROJECT.md` (stack, test commands, external skills, integrations, production hosts/services, deployment steps).
   - Flag contradictions with `PRODUCT.md` or `DESIGN.md` rather than silently rewriting brand/product decisions (suggest `/impeccable doctor` or `/impeccable document` for visual drift).
   - Separate **Active** capabilities from **Planned / Deferred** items explicitly (no fiction).
4. **Verify:** Confirm zero secrets written (`node .agents/skills/san_ai/scripts/render_handover.mjs --check-secrets` if `docs/` exists) and present a crisp diff summary.
