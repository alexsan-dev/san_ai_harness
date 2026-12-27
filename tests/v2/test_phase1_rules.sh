#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 1 — v4.0 CONSTITUTION, 3 ENGLISH RULES & AGENTS.md
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
TEMPLATES_DIR="${ROOT_DIR}/src/skills/san_ai/templates"
RULES_DIR="${TEMPLATES_DIR}/rules"

PASSED_TESTS=0
FAILED_TESTS=0

green() { echo -e "\033[32m✔ $1\033[0m"; }
red() { echo -e "\033[31m✘ $1\033[0m"; }
info() { echo -e "\033[34mℹ $1\033[0m"; }

assert_true() {
  local desc="$1"
  local condition="$2"
  if eval "$condition"; then
    green "$desc"
    PASSED_TESTS=$((PASSED_TESTS + 1))
  else
    red "FAIL: $desc"
    FAILED_TESTS=$((FAILED_TESTS + 1))
  fi
}

echo "======================================================================"
echo "  TEST PHASE 1 : v4.0 CONSTITUTION & 3 CANONICAL ENGLISH RULES"
echo "======================================================================"

info "1. Checking native always_on index files (no YAML frontmatter)"
assert_true "AGENTS_INDEX_TEMPLATE.md does NOT start with '---'" \
  '[ "$(head -n 1 "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md")" != "---" ]'
assert_true "GEMINI_INDEX_TEMPLATE.md does NOT start with '---'" \
  '[ "$(head -n 1 "${TEMPLATES_DIR}/GEMINI_INDEX_TEMPLATE.md")" != "---" ]'
assert_true "AGENTS_INDEX_TEMPLATE.md keeps Smart Merge marker" \
  'grep -q "<!-- san_\* context (generated) -->" "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md"'

AGENTS_SIZE=$(wc -c < "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md" | tr -d ' ')
assert_true "AGENTS_INDEX_TEMPLATE.md is < 4 KB (${AGENTS_SIZE} bytes)" \
  '[ "${AGENTS_SIZE}" -lt 4096 ]'

info "2. Checking unified /san_ai (7 verbs), external skills & Dual-Harness routing"
for term in "san_ai" "init" "sync" "plan" "build" "verify" "ship" "handover" "Prompt-Roadmap" "impeccable" "inherit-user-model" "models.json" "120k" "swarm" "san_swarm"; do
  assert_true "AGENTS_INDEX_TEMPLATE.md includes '${term}'" \
    'grep -qi "$term" "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md"'
  assert_true "GEMINI_INDEX_TEMPLATE.md includes '${term}'" \
    'grep -qi "$term" "${TEMPLATES_DIR}/GEMINI_INDEX_TEMPLATE.md"'
done
assert_true "AGENTS_INDEX_TEMPLATE.md includes {{SKILLS_LIST}} placeholder" \
  'grep -q "{{SKILLS_LIST}}" "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md"'
assert_true "Zero hardcoded model names in templates" \
  '! grep -qE "gemini-4-hydrogen-xhigh|gemini-4-argon|gemini-3\.1-pro-high|gemini-3\.8-flash-high" "${TEMPLATES_DIR}/AGENTS_INDEX_TEMPLATE.md" "${TEMPLATES_DIR}/GEMINI_INDEX_TEMPLATE.md" "${RULES_DIR}/PROJECT_TEMPLATE.md"'

info "3. Checking 3 canonical rules (PROJECT, PRODUCT, API)"
RULE_COUNT=$(find "${RULES_DIR}" -maxdepth 1 -name "*.md" | wc -l | tr -d ' ')
assert_true "Exactly 3 rule templates exist (${RULE_COUNT}/3)" '[ "${RULE_COUNT}" -eq 3 ]'
assert_true "PROJECT_TEMPLATE.md has trigger: always_on and 5 profiles" \
  'grep -q "trigger: always_on" "${RULES_DIR}/PROJECT_TEMPLATE.md" && grep -q "global_saas.*cli_devtools.*api_platform.*mobile_consumer.*low_bandwidth_offline" "${RULES_DIR}/PROJECT_TEMPLATE.md"'
assert_true "PRODUCT_TEMPLATE.md has trigger: model_decision" \
  'grep -q "trigger: model_decision" "${RULES_DIR}/PRODUCT_TEMPLATE.md"'
assert_true "API_TEMPLATE.md has trigger: glob with Contract-First, BOLA/IDOR & Idempotency-Key" \
  'grep -q "trigger: glob" "${RULES_DIR}/API_TEMPLATE.md" && grep -q "Contract-First" "${RULES_DIR}/API_TEMPLATE.md" && grep -q "Idempotency-Key" "${RULES_DIR}/API_TEMPLATE.md" && grep -q "IDOR" "${RULES_DIR}/API_TEMPLATE.md"'
assert_true "Obsolete rules BRAND_TEMPLATE.md and LOGO_TEMPLATE.md removed" \
  '[ ! -f "${RULES_DIR}/BRAND_TEMPLATE.md" ] && [ ! -f "${RULES_DIR}/LOGO_TEMPLATE.md" ]'

info "4. Validating 3 rules via agy plugin validate --strict --json"
if command -v agy >/dev/null 2>&1; then
  TMP_PLUGIN_DIR=$(mktemp -d /tmp/test_san_rules_XXXXXX)
  mkdir -p "${TMP_PLUGIN_DIR}/rules"
  cat << 'EOF' > "${TMP_PLUGIN_DIR}/plugin.json"
{
  "name": "san-mock-rules",
  "version": "4.0.0",
  "description": "Mock plugin validating 3 canonical English rules"
}
EOF
  cp "${RULES_DIR}"/*.md "${TMP_PLUGIN_DIR}/rules/"
  for f in "${TMP_PLUGIN_DIR}/rules"/*_TEMPLATE.md; do
    mv "$f" "${f//_TEMPLATE/}"
  done
  VALIDATE_OUT=$(agy plugin validate "${TMP_PLUGIN_DIR}" --strict --json 2>&1)
  VALIDATE_CODE=$?
  rm -rf "${TMP_PLUGIN_DIR}"
  assert_true "agy plugin validate --strict --json exited 0" '[ "${VALIDATE_CODE}" -eq 0 ]'
  VALIDATE_RULES_COUNT=$(node -e "const r = JSON.parse(process.argv[1]); console.log(r.components?.rules || 0);" "${VALIDATE_OUT}")
  assert_true "agy plugin validate detected exactly 3 rules (${VALIDATE_RULES_COUNT})" '[ "${VALIDATE_RULES_COUNT}" -eq 3 ]'
  VALIDATE_BAD=$(node -e "const r = JSON.parse(process.argv[1]); console.log((r.findings || []).filter(f => f.severity === 'error' || f.severity === 'warning').length);" "${VALIDATE_OUT}")
  assert_true "agy plugin validate reported 0 errors/warnings" '[ "${VALIDATE_BAD}" -eq 0 ]'
else
  info "agy not in PATH — skipped"
fi

info "5. Checking generated AGENTS.md size (< 4096 bytes) and unified san_ai skill"
TMP_AGENTS_GEN_DIR=$(mktemp -d /tmp/test_san_agents_gen_XXXXXX)
node --input-type=module -e "import { generateAgentsContext } from '${ROOT_DIR}/src/cli/installer.js'; generateAgentsContext('${TMP_AGENTS_GEN_DIR}');"
GEN_AGENTS_SIZE=$(wc -c < "${TMP_AGENTS_GEN_DIR}/AGENTS.md" | tr -d ' ')
assert_true "Generated AGENTS.md is < 4096 bytes (${GEN_AGENTS_SIZE} bytes)" '[ "${GEN_AGENTS_SIZE}" -lt 4096 ]'
assert_true "Generated AGENTS.md lists san_ai" 'grep -q "san_ai" "${TMP_AGENTS_GEN_DIR}/AGENTS.md"'
rm -rf "${TMP_AGENTS_GEN_DIR}"

info "6. Verifying AGENTS.md preservation during hygiene/init"
TMP_HYGIENE_DIR=$(mktemp -d /tmp/test_san_preserve_agents_XXXXXX)
(
  cd "${TMP_HYGIENE_DIR}"
  git init -q
  git config user.name "Tester"
  git config user.email "tester@example.com"
  echo "# Sovereign user AGENTS.md" > AGENTS.md
  echo "legacy claude" > CLAUDE.md
  echo "legacy cursor" > .cursorrules
  git add AGENTS.md CLAUDE.md .cursorrules
  git commit -m "init" -q
  bash "${ROOT_DIR}/src/skills/san_ai/scripts/git_ai_hygiene.sh" > /dev/null 2>&1
)
assert_true "git_ai_hygiene.sh preserves AGENTS.md and removes CLAUDE.md" \
  '[ -f "${TMP_HYGIENE_DIR}/AGENTS.md" ] && [ ! -f "${TMP_HYGIENE_DIR}/CLAUDE.md" ]'
node "${ROOT_DIR}/src/cli/index.js" init --local --all --dir="${TMP_HYGIENE_DIR}" > /dev/null 2>&1
assert_true "init preserves custom AGENTS.md (Smart Merge)" \
  'grep -q "Sovereign user AGENTS.md" "${TMP_HYGIENE_DIR}/AGENTS.md"'
rm -rf "${TMP_HYGIENE_DIR}"

echo "======================================================================"
echo "  PHASE 1 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
