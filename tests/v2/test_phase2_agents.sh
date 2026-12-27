#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 2 — 4 FOCUSED ENGLISH WORKERS (3 READ-ONLY, 1 WRITE)
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
AGENTS_DIR="${ROOT_DIR}/src/agents"

PASSED_TESTS=0
FAILED_TESTS=0

green() { echo -e "\033[32m✔ $1\033[0m"; }
red() { echo -e "\033[31m✘ $1\033[0m"; }
info() { echo -e "\033[34mℹ $1\033[0m"; }

assert_true() {
  local desc="$1"
  local condition="$2"
  if eval "${condition}"; then
    green "$desc"
    PASSED_TESTS=$((PASSED_TESTS + 1))
  else
    red "FAIL: $desc"
    FAILED_TESTS=$((FAILED_TESTS + 1))
  fi
}

echo "======================================================================"
echo "  TEST PHASE 2 : 4 FOCUSED WORKERS (san-explorer, architect, builder, auditor)"
echo "======================================================================"

EXPECTED_AGENTS=(
  "san-explorer.md"
  "san-architect.md"
  "san-builder.md"
  "san-auditor.md"
)

for agent in "${EXPECTED_AGENTS[@]}"; do
  assert_true "Agent exists: src/agents/${agent}" '[ -f "${AGENTS_DIR}/${agent}" ]'
done
ACTUAL_COUNT=$(find "${AGENTS_DIR}" -maxdepth 1 -name "*.md" | wc -l | tr -d ' ')
assert_true "Exactly 4 agent files exist (${ACTUAL_COUNT}/4)" '[ "${ACTUAL_COUNT}" -eq 4 ]'

for agent in "${EXPECTED_AGENTS[@]}"; do
  AGENT_FILE="${AGENTS_DIR}/${agent}"
  BASE_NAME="${agent%.md}"
  assert_true "${agent} valid YAML frontmatter & Dual-Harness routing" \
    "python3 -c \"
import yaml
expected_skills = {
  'san-explorer.md': ['skills/san_ai'],
  'san-architect.md': ['skills/san_ai'],
  'san-builder.md': ['skills/san_ai'],
  'san-auditor.md': ['skills/san_ai'],
}
text = open('${AGENT_FILE}').read()
assert text.startswith('---')
fm = yaml.safe_load(text.split('---', 2)[1])
assert fm['name'] == '${BASE_NAME}'
assert fm['mainAgent'] is False
assert fm['subagent'] is True
assert fm['model'] == 'pro'
assert fm['skills'] == expected_skills['${agent}'], fm['skills']
assert 'send_message' in text
assert 'models.json' in text and 'swarm' in text
\""
done

# Least-privilege verification: 3 read-only, 1 write
for ro in "san-explorer.md" "san-architect.md" "san-auditor.md"; do
  FM=$(python3 -c "print(open('${AGENTS_DIR}/${ro}').read().split('---', 2)[1])")
  assert_true "${ro} has NO write_file / edit_file" \
    '! echo "${FM}" | grep -qE "write_file|edit_file"'
done
assert_true "san-explorer.md uses sandbox policy" 'grep -Eq "^commandExecutionPolicy:[[:space:]]*\"?sandbox\"?" "${AGENTS_DIR}/san-explorer.md"'
assert_true "san-architect.md uses off policy" 'grep -Eq "^commandExecutionPolicy:[[:space:]]*\"?off\"?" "${AGENTS_DIR}/san-architect.md"'
assert_true "san-auditor.md uses auto policy" 'grep -Eq "^commandExecutionPolicy:[[:space:]]*\"?auto\"?" "${AGENTS_DIR}/san-auditor.md"'
assert_true "san-builder.md has write_file and edit_file" \
  'grep -q "write_file" "${AGENTS_DIR}/san-builder.md" && grep -q "edit_file" "${AGENTS_DIR}/san-builder.md"'

# Behavioral invariants
assert_true "san-architect.md enforces Pre-Mortem, Contract-First, Mini-ADR" \
  'grep -q "Pre-Mortem" "${AGENTS_DIR}/san-architect.md" && grep -q "Contract-First" "${AGENTS_DIR}/san-architect.md" && grep -q "Mini-ADR" "${AGENTS_DIR}/san-architect.md"'
assert_true "san-builder.md references external skills (impeccable) & zero testing theater" \
  'grep -q "impeccable" "${AGENTS_DIR}/san-builder.md" && grep -q "Testing Theater" "${AGENTS_DIR}/san-builder.md"'
assert_true "san-auditor.md emits binary PASS | REWORK verdict & inspects PNGs" \
  'grep -q "PASS" "${AGENTS_DIR}/san-auditor.md" && grep -q "REWORK" "${AGENTS_DIR}/san-auditor.md" && grep -q "PNG" "${AGENTS_DIR}/san-auditor.md"'

if command -v agy >/dev/null 2>&1; then
  TMP_PLUGIN_DIR=$(mktemp -d /tmp/san-v4-agents-val.XXXXXX)
  trap 'rm -rf "${TMP_PLUGIN_DIR}"' EXIT
  cat << 'EOF' > "${TMP_PLUGIN_DIR}/plugin.json"
{
  "name": "san-ai-harness",
  "version": "4.0.0",
  "description": "SAN AI Harness v4.0 - 4 focused workers"
}
EOF
  mkdir -p "${TMP_PLUGIN_DIR}/agents"
  cp "${AGENTS_DIR}"/*.md "${TMP_PLUGIN_DIR}/agents/"
  VAL_OUT=$(agy plugin validate "${TMP_PLUGIN_DIR}" --strict --json 2>/dev/null)
  VAL_EXIT=$?
  assert_true "agy plugin validate --strict --json exited 0" '[ "${VAL_EXIT}" -eq 0 ]'
  DETECTED=$(echo "${VAL_OUT}" | python3 -c "import sys,json; print(json.load(sys.stdin).get('components',{}).get('agents',0))")
  ERRORS=$(echo "${VAL_OUT}" | python3 -c "import sys,json; print(len([f for f in json.load(sys.stdin).get('findings',[]) if f.get('severity') in ('error','warning')]))")
  assert_true "agy detected 4 agents with 0 errors/warnings (${DETECTED}, err=${ERRORS})" \
    '[ "${DETECTED}" -eq 4 ] && [ "${ERRORS}" -eq 0 ]'
else
  info "agy not in PATH — skipped"
fi

echo "======================================================================"
echo "  PHASE 2 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
