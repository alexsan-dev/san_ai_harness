# ROADMAP — `san_tool` alignment (English-first runtime & actionable diagnostics)

> Remaining findings from `san_audit.mjs` after branding/docs alignment. Execute with `san_executer`; archive with `archive_roadmap.sh`.

## Phase 1 — CLI strings to English (`I18N_CLI_SCRIPTS_EN`)
- [ ] Translate French user-facing strings in `src/cli/installer.js` (lines ~1779, 1894, 1922, 1923) to English.
- [ ] Translate `scripts/sync-version.mjs:30` to English.
- [ ] Run `npm test` and fix tests asserting old French output.

## Phase 2 — Shared scripts diagnostics (`DIAG_NO_DOC_LINKS`)
- [ ] Add `[ERR_*] -> Fix -> Docs` output to `src/shared/scripts/*` (`archive_roadmap.sh`, `verify_tracking_and_seo.sh`, `svg_to_png.mjs`), then `npm run sync`.
- [ ] Same for skill-local scripts (`check_lorem.sh`, `changelog_helper.sh`, `git_ai_hygiene.sh`, `score_idea.py`) — translate `[ERREUR]` to English.
- [ ] Add matching anchors to `docs/TROUBLESHOOTING.md`.

## Phase 3 — Workflows & hooks
- [ ] Emit `::error::[ERR_CI_MISSING_SECRET]` / `[ERR_NPM_OIDC_PUBLISH]` + docs link in `.github/workflows/*.yml` and `scripts/deploy-site.sh`.
- [ ] Add doc links to fatal paths in `src/hooks/scripts/*.mjs`.

## Phase 4 — Verification
- [ ] `node ~/.gemini/config/skills/san_tool/scripts/san_audit.mjs . --strict` → 0 FAIL.
- [ ] `npm test` and `npm pack --dry-run` green.
