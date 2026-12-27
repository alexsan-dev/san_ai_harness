#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 8 (END-TO-END VALIDATION — v4.0 DEVELOPER FLOW)
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
CLI_BIN="${FRAMEWORK_ROOT}/src/cli/index.js"

TOTAL_TESTS=0
PASSED_TESTS=0

pass() { TOTAL_TESTS=$((TOTAL_TESTS + 1)); PASSED_TESTS=$((PASSED_TESTS + 1)); echo "  [OK] $1"; }
fail() { TOTAL_TESTS=$((TOTAL_TESTS + 1)); echo "  [FAIL] $1" >&2; exit 1; }

[[ -f "${CLI_BIN}" ]] || fail "CLI binary missing: ${CLI_BIN}"
TMP_BASE="$(mktemp -d /tmp/test_san_phase8_XXXXXX)"
cleanup() { rm -rf "${TMP_BASE}"; }
trap cleanup EXIT

echo "--- [TEST 1/6] Realistic Next.js / TypeScript client project ---"
CLIENT_DIR="${TMP_BASE}/client_app"
mkdir -p "${CLIENT_DIR}/src/app"
cat << 'EOF' > "${CLIENT_DIR}/package.json"
{ "name": "client-app", "version": "1.0.0", "scripts": { "test": "node -e 'process.exit(0)'" } }
EOF
cat << 'EOF' > "${CLIENT_DIR}/src/app/page.tsx"
export default function HomePage() { return <main><h1>Billing Console</h1></main>; }
EOF
cat << 'EOF' > "${CLIENT_DIR}/.gitignore"
node_modules/
EOF
(cd "${CLIENT_DIR}" && git init -q && git config user.name "QA" && git config user.email "qa@example.com" && git add . && git commit -m "init" -q)
pass "Client project initialized in Git."

node "${CLI_BIN}" init --local --all --dir="${CLIENT_DIR}" > "${TMP_BASE}/install.log" 2>&1 || { cat "${TMP_BASE}/install.log" >&2; fail "Local install failed"; }
SKILL_COUNT=$(find "${CLIENT_DIR}/.agents/skills" -mindepth 1 -maxdepth 1 -type d -name "san_*" | wc -l)
[[ "${SKILL_COUNT}" -eq 1 ]] || fail "Expected 1 unified skill (san_ai), got ${SKILL_COUNT}"
[[ -d "${CLIENT_DIR}/.agents/skills/san_ai" ]] || fail "Missing san_ai skill"
pass "1 unified skill (san_ai, 7 verbs) deployed in .agents/skills/."

for rule_file in PROJECT.md PRODUCT.md API.md; do
  [[ -f "${CLIENT_DIR}/.agents/rules/${rule_file}" ]] || fail "Missing rule ${rule_file}"
done
pass "3 canonical rules deployed (PROJECT.md, PRODUCT.md, API.md)."

AGENT_COUNT=$(find "${CLIENT_DIR}/.agents/agents" -maxdepth 1 -name "san-*.md" | wc -l)
[[ "${AGENT_COUNT}" -eq 4 ]] || fail "Expected 4 agents, got ${AGENT_COUNT}"
pass "4 focused workers deployed in .agents/agents/."

[[ -f "${CLIENT_DIR}/.agents/GEMINI.md" ]] || fail "Missing .agents/GEMINI.md"
[[ -x "${CLIENT_DIR}/.agents/hooks/scripts/pre_invocation.mjs" && -x "${CLIENT_DIR}/.agents/hooks/scripts/pre_tool_guard.mjs" && -x "${CLIENT_DIR}/.agents/hooks/scripts/session_start.mjs" ]] || fail "Missing executable hook scripts"
pass "GEMINI.md index and 3 executable hooks verified."

SCRIPTS_FOUND=0
while IFS= read -r -d '' sf; do
  SCRIPTS_FOUND=$((SCRIPTS_FOUND + 1))
  [[ -x "${sf}" ]] || fail "Non-executable script: ${sf}"
done < <(find "${CLIENT_DIR}/.agents/skills" -type f \( -name "*.sh" -o -name "*.mjs" \) -print0)
[[ "${SCRIPTS_FOUND}" -ge 10 ]] || fail "Unexpectedly low script count: ${SCRIPTS_FOUND}"
pass "All ${SCRIPTS_FOUND} deployed scripts (*.sh, *.mjs) are executable."

echo "--- [TEST 2/6] Live execution of deployed v4.0 scripts ---"
PROMPT_VAL="${CLIENT_DIR}/.agents/skills/san_ai/scripts/validate_prompt_roadmap.mjs"
mkdir -p "${CLIENT_DIR}/roadmaps"
cat << 'EOF' > "${CLIENT_DIR}/roadmaps/CHECKOUT.md"
# Checkout Prompt-Roadmap
- **Goal:** Add idempotent invoice creation.
- **External skills:** `impeccable`

## Baseline & Scope
Single route invoice checkout page lacking error states and idempotency.

## Pre-Mortem
- **Risk:** Double-submit creates duplicate invoice -> **Check:** Assert deduplication test exits 0.

## Phase 1: Design & Audit
- [ ] Audit existing route and form states.

### Copy-Paste Prompt (Phase 1)
```text
/impeccable critique src/app/
Check accessibility and missing error states before editing code.
```
- **Verification gate:** Critique saved and baseline tests pass.
EOF
(cd "${CLIENT_DIR}" && node "${PROMPT_VAL}" roadmaps/CHECKOUT.md --json | grep -q '"valid": true') || fail "validate_prompt_roadmap.mjs failed"
pass "validate_prompt_roadmap.mjs verified inside client project."

ARCHIVE_SCRIPT="${CLIENT_DIR}/.agents/skills/san_ai/scripts/archive_roadmap.sh"
cat << 'EOF' > "${CLIENT_DIR}/roadmaps/INCOMPLETE.md"
# Incomplete
- [x] Done
- [ ] Pending
EOF
set +e
(cd "${CLIENT_DIR}" && bash "${ARCHIVE_SCRIPT}" roadmaps/INCOMPLETE.md >/dev/null 2>&1)
RC_INC=$?
set -e
[[ "${RC_INC}" -eq 1 ]] || fail "archive_roadmap.sh should exit 1 on incomplete roadmap (got ${RC_INC})"

cat << 'EOF' > "${CLIENT_DIR}/roadmaps/COMPLETE.md"
# Complete
- [x] Done 1
- [x] Done 2
EOF
(cd "${CLIENT_DIR}" && bash "${ARCHIVE_SCRIPT}" roadmaps/COMPLETE.md >/dev/null 2>&1) || fail "archive_roadmap.sh failed on complete roadmap"
[[ -f "${CLIENT_DIR}/roadmaps/archives/COMPLETE.md" ]] || fail "Archived roadmap missing"
pass "archive_roadmap.sh fail-closed + complete archive verified."

DETECT_PROBES="${CLIENT_DIR}/.agents/skills/san_ai/scripts/detect_context_probes.mjs"
PLAN_HTML="${CLIENT_DIR}/.agents/skills/san_ai/scripts/render_plan_html.mjs"
HANDOVER_SCRIPT="${CLIENT_DIR}/.agents/skills/san_ai/scripts/render_handover.mjs"

# detect_context_probes.mjs (local read-only scan, zero silent remote probes)
PROBES_JSON=$(cd "${CLIENT_DIR}" && node "${DETECT_PROBES}" --json)
echo "${PROBES_JSON}" | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8')); if(d.remoteExecuted!==false || !Array.isArray(d.optInRemoteProbes)) process.exit(1);" || fail "detect_context_probes.mjs contract failed"
pass "detect_context_probes.mjs read-only local scan verified (remoteExecuted: false)."

# render_plan_html.mjs (.md -> standalone HTML with inline SVG, Pre-Mortem, Copy button, Decision Cards)
(cd "${CLIENT_DIR}" && node "${PLAN_HTML}" roadmaps/CHECKOUT.md --out=roadmaps/CHECKOUT.html >/dev/null 2>&1) || fail "render_plan_html.mjs failed"
grep -q "<svg" "${CLIENT_DIR}/roadmaps/CHECKOUT.html" && grep -q "Pre-Mortem" "${CLIENT_DIR}/roadmaps/CHECKOUT.html" && grep -qi "copy" "${CLIENT_DIR}/roadmaps/CHECKOUT.html" || fail "CHECKOUT.html missing SVG/Pre-Mortem/Copy button"
pass "render_plan_html.mjs produced standalone visual HTML/SVG executive plan."

# render_handover.mjs (fail-closed secret scan + clean HTML/SVG + optional PDF)
mkdir -p "${CLIENT_DIR}/docs"
FAKE_KEY="sk_""live_""SyntheticHandoverLeak12345"
printf '# Secret Doc\nkey=%s\n' "${FAKE_KEY}" > "${CLIENT_DIR}/docs/01-secret.md"
set +e
(cd "${CLIENT_DIR}" && node "${HANDOVER_SCRIPT}" --dir=docs --out-html=docs/handover/HANDOVER.html --no-pdf > "${TMP_BASE}/ho_secret.log" 2>&1)
RC_SEC=$?
set -e
[[ "${RC_SEC}" -eq 1 ]] && grep -q "ERR_HANDOVER_SECRET" "${TMP_BASE}/ho_secret.log" || fail "render_handover.mjs did not block live secret (rc=${RC_SEC})"
rm -f "${CLIENT_DIR}/docs/01-secret.md"
printf '# Architecture Overview\nBilling console using Next.js and PostgreSQL.\n' > "${CLIENT_DIR}/docs/01-arch.md"
(cd "${CLIENT_DIR}" && node "${HANDOVER_SCRIPT}" --dir=docs --out-html=docs/handover/HANDOVER.html --no-pdf >/dev/null 2>&1) || fail "render_handover.mjs clean build failed"
[[ -f "${CLIENT_DIR}/docs/handover/HANDOVER.html" ]] && grep -q "<svg" "${CLIENT_DIR}/docs/handover/HANDOVER.html" || fail "HANDOVER.html missing or lacks SVG"
pass "render_handover.mjs fail-closed secret guard & HANDOVER.html verified."

echo "--- [TEST 3/6] Global plugin deployment (--global) ---"
GLOBAL_DIR="${TMP_BASE}/global_plugin"
mkdir -p "${GLOBAL_DIR}"
node "${CLI_BIN}" init --global --all --dir="${GLOBAL_DIR}" > "${TMP_BASE}/global.log" 2>&1 || { cat "${TMP_BASE}/global.log" >&2; fail "Global install failed"; }
G_SKILLS=$(find "${GLOBAL_DIR}/skills" -mindepth 1 -maxdepth 1 -type d -name "san_*" | wc -l)
G_AGENTS=$(find "${GLOBAL_DIR}/agents" -maxdepth 1 -name "san-*.md" | wc -l)
[[ "${G_SKILLS}" -eq 1 && "${G_AGENTS}" -eq 4 && -f "${GLOBAL_DIR}/plugin.json" ]] || fail "Global counts wrong: skills=${G_SKILLS}, agents=${G_AGENTS}"
pass "Global plugin deployed (1 skill, 4 agents, plugin.json)."

if command -v agy >/dev/null 2>&1; then
  agy plugin validate "${GLOBAL_DIR}" --strict --json > "${TMP_BASE}/agy_val.json" 2>&1 || { cat "${TMP_BASE}/agy_val.json" >&2; fail "agy plugin validate failed"; }
  pass "agy plugin validate --strict --json exited 0."
else
  pass "agy not found in PATH; plugin validation skipped."
fi

echo "--- [TEST 4/6] Git isolation & legacy residue purge ---"
grep -F -q "/.agents/" "${CLIENT_DIR}/.gitignore" || fail ".gitignore missing /.agents/"
grep -F -q "/.agents/" "${CLIENT_DIR}/.git/info/exclude" || fail ".git/info/exclude missing /.agents/"
[[ -z "$(git -C "${CLIENT_DIR}" status --porcelain | grep '\.agents' || true)" ]] || fail ".agents/ leaked into git status"
echo "# Legacy" > "${CLIENT_DIR}/CLAUDE.md"
echo "legacy" > "${CLIENT_DIR}/.cursorrules"
(cd "${CLIENT_DIR}" && git add -f CLAUDE.md .cursorrules && git commit -m "legacy" -q)
node "${CLI_BIN}" init --local --all --dir="${CLIENT_DIR}" > "${TMP_BASE}/purge.log" 2>&1
[[ ! -f "${CLIENT_DIR}/CLAUDE.md" && ! -f "${CLIENT_DIR}/.cursorrules" ]] || fail "Legacy files not purged"
[[ -z "$(git -C "${CLIENT_DIR}" ls-files CLAUDE.md .cursorrules || true)" ]] || fail "Legacy files still tracked in Git"
pass "Git isolation and legacy residue purge verified."

echo "--- [TEST 5/6] Smart Merge & external skill preservation ---"
echo "CUSTOM PRODUCT DOC" > "${CLIENT_DIR}/.agents/rules/PRODUCT.md"
mkdir -p "${CLIENT_DIR}/.agents/skills/my_custom_skill"
cat << 'EOF' > "${CLIENT_DIR}/.agents/skills/my_custom_skill/SKILL.md"
---
name: my_custom_skill
description: Custom project skill
---
# Custom
EOF
node "${CLI_BIN}" init --local --all --dir="${CLIENT_DIR}" > "${TMP_BASE}/merge.log" 2>&1
grep -q "CUSTOM PRODUCT DOC" "${CLIENT_DIR}/.agents/rules/PRODUCT.md" || fail "PRODUCT.md overwritten"
[[ -f "${CLIENT_DIR}/.agents/skills/my_custom_skill/SKILL.md" ]] || fail "Custom skill deleted"
TOTAL_SKILLS=$(find "${CLIENT_DIR}/.agents/skills" -mindepth 1 -maxdepth 1 -type d | wc -l)
[[ "${TOTAL_SKILLS}" -eq 2 ]] || fail "Expected 2 skills (san_ai + 1 custom), got ${TOTAL_SKILLS}"
pass "Smart Merge preserved PRODUCT.md and external custom skill (2 total)."

echo "--- [TEST 6/6] Universal hygiene of unified /san_ai skill & 4 agents ---"
PERSONAL_HITS=$(grep -rnE --exclude-dir="__pycache__" "/home/[a-zA-Z0-9._-]+/PROJECTS|/Users/[a-zA-Z0-9._-]+/" "${FRAMEWORK_ROOT}/src/skills" "${FRAMEWORK_ROOT}/src/agents" || true)
[[ -z "${PERSONAL_HITS}" ]] || fail "Personal paths found: ${PERSONAL_HITS}"
pass "Zero personal absolute paths across src/skills/ and src/agents/."

REGIONAL_HITS=$(grep -rniE --exclude-dir="__pycache__" "\b(MTN MoMo|Airtel Money|Brazzaville|Pointe-Noire|Congo-Brazzaville|FCFA|XAF)\b" "${FRAMEWORK_ROOT}/src/skills" "${FRAMEWORK_ROOT}/src/agents" || true)
[[ -z "${REGIONAL_HITS}" ]] || fail "Regional hardcode found in core skills/agents: ${REGIONAL_HITS}"
pass "Zero regional hardcode (Congo/MoMo/FCFA/XAF) in core skills/agents."

for d in "${FRAMEWORK_ROOT}/src/skills"/san_*; do
  [[ -f "${d}/SKILL.md" ]] || fail "Missing SKILL.md in ${d}"
  [[ "$(head -n 1 "${d}/SKILL.md")" == "---" ]] || fail "Invalid YAML start in ${d}/SKILL.md"
  grep -q "^name:" "${d}/SKILL.md" && grep -q "^description:" "${d}/SKILL.md" || fail "Incomplete frontmatter in ${d}/SKILL.md"
done
pass "Unified /san_ai skill has valid YAML frontmatter."

echo "======================================================================"
echo "PHASE 8 E2E TOTAL: ${PASSED_TESTS}/${TOTAL_TESTS} PASSED (100% GREEN)"
echo "======================================================================"
