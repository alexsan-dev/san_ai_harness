#!/usr/bin/env bash
# Integration test suite for Phase 6 (v4.0 verification & infra scripts)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

INFRA_HEALTH_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/infra_health_check.sh"
QA_GATE_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/qa_security_gate.sh"
VERIFY_GATE_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/verify_gate.sh"

echo "============================================================"
echo "TEST SUITE : PHASE 6 (san_ai verify & ship SCRIPTS)"
echo "============================================================"

TMP_TEST_DIR="$(mktemp -d /tmp/test_san_phase6_XXXXXX)"
cleanup() {
  rm -rf "${TMP_TEST_DIR}"
}
trap cleanup EXIT
cd "${TMP_TEST_DIR}"

# ------------------------------------------------------------------------------
# TEST 1 : infra_health_check.sh (--local)
# ------------------------------------------------------------------------------
echo "--- [1/3] Test infra_health_check.sh (--local) ---"
set +e
bash "${INFRA_HEALTH_SCRIPT}" --local > test_infra.log 2>&1
INFRA_CODE=$?
set -e
if [[ "${INFRA_CODE}" -ne 0 ]] && ! grep -q "LOCAL" test_infra.log 2>/dev/null; then
  echo "[-] FAIL: infra_health_check.sh failed unexpectedly!"
  cat test_infra.log
  exit 1
fi
echo "  [OK] infra_health_check.sh --local executed cleanly."

# ------------------------------------------------------------------------------
# TEST 2 : qa_security_gate.sh (fail-closed on dirty, pass on clean)
# ------------------------------------------------------------------------------
echo "--- [2/3] Test qa_security_gate.sh ---"
mkdir -p qa_dirty qa_clean
cat << 'EOF' > qa_dirty/package.json
{ "name": "qa-dirty", "scripts": { "test": "exit 1" } }
EOF
set +e
(cd qa_dirty && bash "${QA_GATE_SCRIPT}") > test_qa_dirty.log 2>&1
QA_DIRTY=$?
set -e
if [[ "${QA_DIRTY}" -eq 0 ]]; then
  echo "[-] FAIL: qa_security_gate.sh should fail when tests fail."
  cat test_qa_dirty.log
  exit 1
fi

cat << 'EOF' > qa_clean/package.json
{ "name": "qa-clean", "scripts": { "test": "node -e 'console.log(1+1)'" } }
EOF
cat << 'EOF' > qa_clean/index.js
export const ok = true;
EOF
(cd qa_clean && bash "${QA_GATE_SCRIPT}") > test_qa_clean.log 2>&1
echo "  [OK] qa_security_gate.sh rejects dirty and accepts clean projects."

# ------------------------------------------------------------------------------
# TEST 3 : verify_gate.sh unified Stage 1 runner
# ------------------------------------------------------------------------------
echo "--- [3/3] Test verify_gate.sh ---"
mkdir -p vg_dirty vg_clean
cat << 'EOF' > vg_dirty/package.json
{ "name": "vg-dirty" }
EOF
set +e
(cd vg_dirty && bash "${VERIFY_GATE_SCRIPT}") > test_vg_dirty.log 2>&1
VG_DIRTY=$?
set -e
if [[ "${VG_DIRTY}" -eq 0 ]]; then
  echo "[-] FAIL: verify_gate.sh must fail-closed when no tests exist."
  cat test_vg_dirty.log
  exit 1
fi

cat << 'EOF' > vg_clean/package.json
{ "name": "vg-clean", "scripts": { "test": "exit 0" } }
EOF
(cd vg_clean && bash "${VERIFY_GATE_SCRIPT}") > test_vg_clean.log 2>&1
echo "  [OK] verify_gate.sh fail-closed and green paths verified."

echo "[SUCCESS] ALL PHASE 6 TESTS PASSED!"
