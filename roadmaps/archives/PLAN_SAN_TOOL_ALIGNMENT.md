> **CERTIFICATION D'ARCHIVAGE CARTÉSIENNE :**  
> - **Statut :** 100 % des tâches vérifiées et prouvées dans la codebase.  
> - **Date d'Archivage :** 2026-12-26 23:50:03  
> - **Empreinte SHA-256 Initiale :** `2247ab1786ac54fbdec45a3e651b44e9b33664ca177c382ba219bba330f09ff9`  
> - **Tâches validées :** 10 / 10  
> - **Archivé par :** san_planner / san_doc_keeper (Antigravity Framework)

---

# ROADMAP — `san_tool` alignment (English-first runtime & actionable diagnostics)

> Remaining findings from `san_audit.mjs` after branding/docs alignment. Execute with `san_executer`; archive with `archive_roadmap.sh`.

## Phase 1 — CLI strings to English (`I18N_CLI_SCRIPTS_EN`)
- [x] Translate French user-facing strings in `src/cli/installer.js` (lines ~1779, 1894, 1922, 1923) to English.
- [x] Translate `scripts/sync-version.mjs:30` to English.
- [x] Run `npm test` and fix tests asserting old French output.

## Phase 2 — Shared scripts diagnostics (`DIAG_NO_DOC_LINKS`)
- [x] Add `[ERR_*] -> Fix -> Docs` output to `src/shared/scripts/*` (`archive_roadmap.sh`, `verify_tracking_and_seo.sh`, `svg_to_png.mjs`), then `npm run sync`.
- [x] Same for skill-local scripts (`check_lorem.sh`, `changelog_helper.sh`, `git_ai_hygiene.sh`, `score_idea.py`) — translate `[ERREUR]` to English.
- [x] Add matching anchors to `docs/TROUBLESHOOTING.md`.

## Phase 3 — Workflows & hooks
- [x] Emit `::error::[ERR_CI_MISSING_SECRET]` / `[ERR_NPM_OIDC_PUBLISH]` + docs link in `.github/workflows/*.yml` and `scripts/deploy-site.sh`.
- [x] Add doc links to fatal paths in `src/hooks/scripts/*.mjs`.

## Phase 4 — Verification
- [x] `node ~/.gemini/config/skills/san_tool/scripts/san_audit.mjs . --strict` → 0 FAIL.
- [x] `npm test` and `npm pack --dry-run` green.
