#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 5 — UNIFIED /san_ai SKILL, 7 VERBS, LINKS & ZERO DUPLICATES
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
SRC_SKILLS_DIR="${ROOT_DIR}/src/skills"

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
echo "  TEST PHASE 5 : UNIFIED /san_ai SKILL, 7 VERBS, LINKS & ZERO DUPLICATES"
echo "======================================================================"

ALL_SKILLS=("san_ai")
ACTUAL_SKILLS=$(find "${SRC_SKILLS_DIR}" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ')
assert_true "Exactly 1 unified skill directory in src/skills/ (${ACTUAL_SKILLS}/1)" '[ "${ACTUAL_SKILLS}" -eq 1 ]'

for skill in "${ALL_SKILLS[@]}"; do
  sf="${SRC_SKILLS_DIR}/${skill}/SKILL.md"
  assert_true "Exists: src/skills/${skill}/SKILL.md" '[ -f "'"${sf}"'" ]'
  if [ -f "${sf}" ]; then
    lc=$(wc -l < "${sf}" | tr -d ' ')
    assert_true "${skill}/SKILL.md <= 130 lines (${lc})" '[ "'"${lc}"'" -le 130 ]'
    assert_true "${skill}/SKILL.md valid YAML frontmatter" \
      '[ "$(head -n 1 "${sf}")" = "---" ] && grep -qE "^name:\s*${skill}\s*$" "${sf}" && grep -qE "^description:\s*.+" "${sf}"'
  fi
done

for verb in init sync plan build verify ship handover; do
  assert_true "Verb playbook exists: src/skills/san_ai/references/${verb}.md" \
    '[ -f "${SRC_SKILLS_DIR}/san_ai/references/${verb}.md" ]'
done

info "Checking obsolete skills and src/shared/ are removed"
assert_true "src/shared/, skills/, sub-skills/ removed" \
  '[ ! -d "${ROOT_DIR}/src/shared" ] && [ ! -d "${ROOT_DIR}/skills" ] && [ ! -d "${ROOT_DIR}/sub-skills" ]'
for old in san_init san_plan san_build san_verify san_ship san_brainstorming san_planner san_executer san_subagent_manager san_qa_security_expert san_backend_expert san_ux_ui_expert san_designer san_design_tokens san_exporter san_devops_expert san_doc_keeper san_store_legal_expert san_searcher san_copywriter san_growth_expert san_cartographer san_transcriber; do
  assert_true "Obsolete skill ${old} removed" '[ ! -d "${SRC_SKILLS_DIR}/${old}" ]'
done

info "Checking zero personal paths & zero regional hardcode"
assert_true "Zero personal paths in src/skills/" \
  '! grep -rnIE --exclude-dir="__pycache__" "/home/[a-zA-Z0-9._-]+/PROJECTS|/Users/[a-zA-Z0-9._-]+/" "${SRC_SKILLS_DIR}" 2>/dev/null'
assert_true "Zero regional Congo/MoMo/FCFA/XAF hardcode in src/skills/" \
  '! grep -rniE --exclude-dir="__pycache__" "\b(MTN MoMo|Airtel Money|Brazzaville|Pointe-Noire|Congo-Brazzaville|FCFA|XAF)\b" "${SRC_SKILLS_DIR}" 2>/dev/null'

info "Checking relative markdown links (0 dead links)"
TOTAL_LINKS_CHECKED=0
DEAD_LINKS_COUNT=0
while IFS= read -r md_file; do
  [ -z "${md_file}" ] && continue
  file_dir="$(dirname "${md_file}")"
  links=$(sed -E 's/`[^`]*`//g' "${md_file}" | grep -oE '\[[^]]*\]\(([^)]+)\)' | sed -E 's/\[[^]]*\]\(([^)]+)\)/\1/' || true)
  while IFS= read -r link; do
    [ -z "${link}" ] && continue
    if [[ "${link}" =~ ^https?:// ]] || [[ "${link}" =~ ^mailto: ]] || [[ "${link}" =~ ^file:// ]] || [[ "${link}" =~ ^# ]]; then
      continue
    fi
    target_path="${link%%#*}"
    [ -z "${target_path}" ] && continue
    TOTAL_LINKS_CHECKED=$((TOTAL_LINKS_CHECKED + 1))
    if [ -f "${file_dir}/${target_path}" ] || [ -d "${file_dir}/${target_path}" ]; then
      PASSED_TESTS=$((PASSED_TESTS + 1))
    else
      red "DEAD LINK in ${md_file#${SRC_SKILLS_DIR}/} -> ${link}"
      FAILED_TESTS=$((FAILED_TESTS + 1))
      DEAD_LINKS_COUNT=$((DEAD_LINKS_COUNT + 1))
    fi
  done <<< "${links}"
done < <(find "${SRC_SKILLS_DIR}" -type f -name "*.md" | sort)
assert_true "0 dead relative links (${TOTAL_LINKS_CHECKED} checked)" '[ "${DEAD_LINKS_COUNT}" -eq 0 ] && [ "${TOTAL_LINKS_CHECKED}" -gt 0 ]'

info "Checking Python workflows --self-test and sync:check"
SLICE_WF="${SRC_SKILLS_DIR}/san_ai/scripts/autonomous_slice_workflow.py"
AUDIT_WF="${SRC_SKILLS_DIR}/san_ai/scripts/parallel_audit_workflow.py"
assert_true "autonomous_slice_workflow.py --self-test passes" \
  '[ -x "${SLICE_WF}" ] && python3 -m py_compile "${SLICE_WF}" && python3 "${SLICE_WF}" --self-test >/dev/null 2>&1'
assert_true "parallel_audit_workflow.py --self-test passes" \
  '[ -x "${AUDIT_WF}" ] && python3 -m py_compile "${AUDIT_WF}" && python3 "${AUDIT_WF}" --self-test >/dev/null 2>&1'
assert_true "scripts/sync-shared.mjs --check passes (17 single-owner scripts)" \
  'node "${ROOT_DIR}/scripts/sync-shared.mjs" --check >/dev/null'

echo "======================================================================"
echo "  PHASE 5 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
