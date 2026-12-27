#!/usr/bin/env bash
# ==============================================================================
# OFFICIAL E2E CERTIFICATION SUITE — SAN AI HARNESS v4.0 (DEVELOPER FLOW)
# ==============================================================================
set -euo pipefail
export PATH="${HOME}/.local/bin:${PATH}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
CLI_INDEX="${FRAMEWORK_ROOT}/src/cli/index.js"
HOOK_SCRIPTS_DIR="${FRAMEWORK_ROOT}/src/hooks/scripts"

QA_SECURITY_GATE="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/qa_security_gate.sh"
BACKEND_GATE="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/backend_quality_gate.sh"
FRONT_GATE="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/front_quality_gate.sh"
E2E_GATE="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/e2e_verification_gate.sh"
VERIFY_GATE="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/verify_gate.sh"

TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0

pass() { TOTAL_TESTS=$((TOTAL_TESTS + 1)); PASSED_TESTS=$((PASSED_TESTS + 1)); echo "  ✔ $1"; }
fail() { TOTAL_TESTS=$((TOTAL_TESTS + 1)); FAILED_TESTS=$((FAILED_TESTS + 1)); echo "  ✖ FAIL: $1" >&2; }
assert_true() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

TMP_ROOT="$(mktemp -d /tmp/test_san_v4_e2e_XXXXXX)"
trap 'rm -rf "${TMP_ROOT}"' EXIT

echo "=== [1/4] Global plugin packaging & agy plugin validate --strict ==="
TMP_GLOBAL="${TMP_ROOT}/global_plugin"
mkdir -p "${TMP_GLOBAL}"
node "${CLI_INDEX}" init --global --all --dir="${TMP_GLOBAL}" | grep -q "GLOBAL PLUGIN PACKAGING"
assert_true "Global plugin structure (1 skill, 4 agents, 3 rules, 3 hooks)" \
  '[ "$(find "${TMP_GLOBAL}/skills" -mindepth 1 -maxdepth 1 -type d -name "san_*" | wc -l)" -eq 1 ] && [ -d "${TMP_GLOBAL}/skills/san_ai" ] && [ "$(find "${TMP_GLOBAL}/agents" -name "san-*.md" | wc -l)" -eq 4 ] && [ "$(find "${TMP_GLOBAL}/rules" -name "*.md" | wc -l)" -eq 3 ] && [ -x "${TMP_GLOBAL}/hooks/scripts/pre_tool_guard.mjs" ]'

if command -v agy >/dev/null 2>&1; then
  AGY_JSON=$(agy plugin validate "${TMP_GLOBAL}" --strict --json 2>/dev/null)
  assert_true "agy plugin validate --strict --json passed with 0 findings" \
    'node -e "const d=JSON.parse(process.argv[1]); if(d.components.skills!==1||d.components.agents!==4||d.components.rules!==3||d.components.hooks!==1||(d.findings||[]).length!==0) process.exit(1);" "${AGY_JSON}"'
fi

echo "=== [2/4] Local Next.js install + doctor 6/6 + Git isolation ==="
TMP_CLIENT="${TMP_ROOT}/client"
mkdir -p "${TMP_CLIENT}/src/app"
cat << 'EOF' > "${TMP_CLIENT}/package.json"
{ "name": "client-app", "scripts": { "test": "node -e 'process.exit(0)'" } }
EOF
cat << 'EOF' > "${TMP_CLIENT}/.gitignore"
node_modules/
/.agents/
/AGENTS.md
/GEMINI.md

# --- ANTIGRAVITY AI ISOLATION (san_*) ---
/.agents/
/GEMINI.md
EOF
(cd "${TMP_CLIENT}" && git init -q && git config user.name "QA" && git config user.email "qa@example.com" && git add . && git commit -m "init" -q)
node "${CLI_INDEX}" init --local --all --dir="${TMP_CLIENT}" > /dev/null
assert_true "doctor reports PASS (6/6 PILLARS GREEN)" 'node "${CLI_INDEX}" doctor --dir="${TMP_CLIENT}" | grep -q "PASS (6/6 PILLARS GREEN)"'
assert_true "git status clean (no .agents/ leak)" '[ -z "$(git -C "${TMP_CLIENT}" status --porcelain)" ]'

echo "=== [3/4] v3.0.2 -> v4.0.0 migration (purge obsolete, preserve custom) ==="
TMP_V3="${TMP_ROOT}/v3"
mkdir -p "${TMP_V3}/.agents/rules" "${TMP_V3}/.agents/agents" "${TMP_V3}/.agents/skills/san_brainstorming" "${TMP_V3}/.agents/skills/san_growth_expert" "${TMP_V3}/.agents/skills/custom_user_skill" "${TMP_V3}/.agents/cache"
(cd "${TMP_V3}" && git init -q && git config user.name "QA" && git config user.email "qa@example.com")
echo "# Custom Brand #E11D48" > "${TMP_V3}/.agents/rules/BRAND.md"
echo "# Obsolete agent" > "${TMP_V3}/.agents/agents/san-coder-back.md"
echo "# Obsolete skill" > "${TMP_V3}/.agents/skills/san_brainstorming/SKILL.md"
echo "# Obsolete skill" > "${TMP_V3}/.agents/skills/san_growth_expert/SKILL.md"
echo -e "---\nname: custom_user_skill\ndescription: Custom\n---" > "${TMP_V3}/.agents/skills/custom_user_skill/SKILL.md"
echo '{"version":"3.0.2"}' > "${TMP_V3}/.agents/models.json"
node "${CLI_INDEX}" update --dir="${TMP_V3}" > /dev/null
assert_true "Obsolete v3 skills/agents/cache purged & custom BRAND.md + custom_user_skill kept" \
  '[ ! -e "${TMP_V3}/.agents/skills/san_brainstorming" ] && [ ! -e "${TMP_V3}/.agents/skills/san_growth_expert" ] && [ ! -e "${TMP_V3}/.agents/agents/san-coder-back.md" ] && [ ! -e "${TMP_V3}/.agents/cache" ] && grep -q "#E11D48" "${TMP_V3}/.agents/rules/BRAND.md" && [ -f "${TMP_V3}/.agents/skills/custom_user_skill/SKILL.md" ]'
assert_true "doctor passes after v3->v4 migration" 'node "${CLI_INDEX}" doctor --dir="${TMP_V3}" | grep -q "PASS (6/6 PILLARS GREEN)"'

echo "=== [4/4] End-to-end hooks & fail-closed gates ==="
S_OUT=$(echo '{"workspacePaths":["'"${FRAMEWORK_ROOT}"'"]}' | node "${HOOK_SCRIPTS_DIR}/session_start.mjs")
assert_true "session_start.mjs emits v4.0 banner" 'echo "${S_OUT}" | grep -q "\[SAN AI HARNESS v4.0\]" && echo "${S_OUT}" | grep -q "4 workers (3 read-only)"'
assert_true "pre_invocation.mjs alerts at threshold" 'echo "{\"forceCompactionCheckForTest\":true}" | node "${HOOK_SCRIPTS_DIR}/pre_invocation.mjs" | grep -q "COMPACTION 120K"'
FAKE_KEY="sk_""live_""SyntheticE2EKey990011"
assert_true "pre_tool_guard.mjs Rule 5 blocks live secret" 'echo "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/pay.js\",\"Content\":\"const k=\\\"'"${FAKE_KEY}"'\\\";\"}}}" | node "${HOOK_SCRIPTS_DIR}/pre_tool_guard.mjs" | grep -q "\"decision\": \"deny\""'

TMP_G="${TMP_ROOT}/gates"; mkdir -p "${TMP_G}/empty" "${TMP_G}/ok"
echo '{"name":"ok","scripts":{"test":"exit 0"}}' > "${TMP_G}/ok/package.json"
assert_true "qa_security_gate.sh fail-closed + green" '(cd "${TMP_G}/empty" && ! bash "${QA_SECURITY_GATE}" >/dev/null 2>&1) && (cd "${TMP_G}/ok" && bash "${QA_SECURITY_GATE}" >/dev/null 2>&1)'
assert_true "verify_gate.sh fail-closed + green" '(cd "${TMP_G}/empty" && ! bash "${VERIFY_GATE}" >/dev/null 2>&1) && (cd "${TMP_G}/ok" && bash "${VERIFY_GATE}" >/dev/null 2>&1)'
assert_true "backend/front/e2e gates fail-closed on empty dir" \
  '(cd "${TMP_G}/empty" && ! bash "${BACKEND_GATE}" >/dev/null 2>&1) && (cd "${TMP_G}/empty" && ! bash "${FRONT_GATE}" >/dev/null 2>&1) && (cd "${TMP_G}/empty" && ! bash "${E2E_GATE}" >/dev/null 2>&1)'

echo "======================================================================"
echo "  E2E v4.0 SUMMARY: ${PASSED_TESTS}/${TOTAL_TESTS} passed (${FAILED_TESTS} failed)"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
