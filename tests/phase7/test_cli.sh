#!/usr/bin/env bash
# Automated integration test suite for universal CLI (Phase 7 — v4.0 Developer Flow)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
CLI_BIN="${FRAMEWORK_ROOT}/src/cli/index.js"

echo "============================================================"
echo "TEST SUITE : PHASE 7 (UNIVERSAL CLI — v4.0)"
echo "============================================================"

[[ -f "${CLI_BIN}" ]] || { echo "[-] ERROR: CLI binary missing: ${CLI_BIN}"; exit 1; }

TMP_DIR="$(mktemp -d /tmp/test_san_phase7_XXXXXX)"
cleanup() { rm -rf "${TMP_DIR}"; }
trap cleanup EXIT

echo "--- [1/5] Base commands (--help, --version, list, flow) ---"
node "${CLI_BIN}" --help > "${TMP_DIR}/help.log" 2>&1
grep -q "UNIFIED /san_ai EDITION" "${TMP_DIR}/help.log" || { cat "${TMP_DIR}/help.log"; exit 1; }

node "${CLI_BIN}" --version > "${TMP_DIR}/version.log" 2>&1
grep -qE "4\.[0-9]+\.[0-9]+" "${TMP_DIR}/version.log" || { cat "${TMP_DIR}/version.log"; exit 1; }

node "${CLI_BIN}" flow > "${TMP_DIR}/flow.log" 2>&1
for stage in "/san_ai init" "/san_ai sync" "/san_ai plan" "/san_ai build" "/san_ai verify" "/san_ai ship" "/san_ai handover" "san-explorer" "san-architect" "san-builder" "san-auditor"; do
  grep -qF "${stage}" "${TMP_DIR}/flow.log" || { echo "[-] Missing ${stage} in flow output"; cat "${TMP_DIR}/flow.log"; exit 1; }
done

node "${CLI_BIN}" list > "${TMP_DIR}/list.log" 2>&1
for expected_item in "san_ai" "init" "sync" "plan" "build" "verify" "ship" "handover"; do
  grep -q "${expected_item}" "${TMP_DIR}/list.log" || { echo "[-] Missing ${expected_item} in list"; exit 1; }
done
echo "  [OK] --help, --version, flow, and list verified (1 unified /san_ai skill, 7 verbs)."

echo "--- [2/5] Local install (--local --all) with Smart Merge & Git isolation ---"
PROJECT_DIR="${TMP_DIR}/test_project"
mkdir -p "${PROJECT_DIR}/.agents/rules"
cd "${PROJECT_DIR}"
git init -q
git config user.name "CLI Tester"
git config user.email "tester@example.com"
echo "# Old Claude config" > CLAUDE.md
echo "cursor rules" > .cursorrules
echo "# CUSTOM USER BRAND INTACT" > .agents/rules/BRAND.md

node "${CLI_BIN}" init --local --all > "${TMP_DIR}/install_all.log" 2>&1

SKILL_COUNT=$(find .agents/skills -mindepth 1 -maxdepth 1 -type d | wc -l)
[[ "${SKILL_COUNT}" -eq 1 ]] || { echo "[-] Expected 1 unified skill (san_ai), got ${SKILL_COUNT}"; exit 1; }
[[ -d ".agents/skills/san_ai" ]] || { echo "[-] Missing .agents/skills/san_ai"; exit 1; }
grep -q "CUSTOM USER BRAND INTACT" .agents/rules/BRAND.md || { echo "[-] Custom BRAND.md overwritten!"; exit 1; }
[[ -f ".agents/rules/PROJECT.md" && -f ".agents/rules/PRODUCT.md" && -f ".agents/rules/API.md" ]] || { echo "[-] Missing core rules"; exit 1; }
[[ -f ".agents/GEMINI.md" ]] || { echo "[-] Missing .agents/GEMINI.md"; exit 1; }
[[ ! -f "CLAUDE.md" && ! -f ".cursorrules" ]] || { echo "[-] Legacy agent residue not purged"; exit 1; }
grep -q ".agents" .gitignore || { echo "[-] .gitignore missing .agents/"; exit 1; }
echo "  [OK] 1 unified skill (san_ai), 3 core rules, custom BRAND.md preserved, residues purged, Git isolated."

echo "--- [3/5] Legacy v3/v4 alias resolution (--skills=san_init,san_planner,san_brainstorming) ---"
PROJECT_GRANULAR="${TMP_DIR}/test_granular"
mkdir -p "${PROJECT_GRANULAR}"
node "${CLI_BIN}" init --local --skills=san_init,san_planner,san_brainstorming --dir="${PROJECT_GRANULAR}" > "${TMP_DIR}/install_granular.log" 2>&1
[[ -d "${PROJECT_GRANULAR}/.agents/skills/san_ai" ]] || {
  echo "[-] Legacy aliases san_init/san_planner/san_brainstorming did not map to san_ai"; cat "${TMP_DIR}/install_granular.log"; exit 1;
}
[[ ! -d "${PROJECT_GRANULAR}/.agents/skills/san_init" && ! -d "${PROJECT_GRANULAR}/.agents/skills/san_plan" ]] || { echo "[-] Legacy skill directory created!"; exit 1; }
echo "  [OK] Legacy alias resolution to unified san_ai verified."

echo "--- [4/5] Dry-Run mode (--dry-run) ---"
PROJECT_DRY="${TMP_DIR}/test_dry"
mkdir -p "${PROJECT_DRY}"
node "${CLI_BIN}" init --local --all --dry-run --dir="${PROJECT_DRY}" > "${TMP_DIR}/install_dry.log" 2>&1
[[ ! -d "${PROJECT_DRY}/.agents/skills" ]] || { echo "[-] --dry-run wrote .agents/skills!"; exit 1; }
echo "  [OK] Dry-Run wrote zero files."

echo "--- [5/5] whats-new and --light mode (.agents/skills.json) ---"
WHATS_NEW_VERSION=$(node --input-type=module -e "import { pathToFileURL } from 'node:url'; const m = await import(pathToFileURL(process.argv[1]).href); console.log(m.LATEST_WHATS_NEW_VERSION);" "${FRAMEWORK_ROOT}/src/cli/whats_new.js")
node "${CLI_BIN}" whats-new | grep -qF "What's New on san_ai_harness v${WHATS_NEW_VERSION}" || { echo "[-] whats-new version mismatch"; exit 1; }

LIGHT_DIR="${TMP_DIR}/light_project"
mkdir -p "${LIGHT_DIR}"
node "${CLI_BIN}" init --local --light --dir="${LIGHT_DIR}" > "${TMP_DIR}/install_light.log" 2>&1
[[ -f "${LIGHT_DIR}/.agents/skills.json" && ! -d "${LIGHT_DIR}/.agents/skills" ]] || { echo "[-] --light mode broken"; exit 1; }
echo "  [OK] whats-new v${WHATS_NEW_VERSION} and --light mode verified."

echo "[SUCCESS] ALL PHASE 7 TESTS PASSED!"
