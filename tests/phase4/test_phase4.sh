#!/usr/bin/env bash
# Integration test suite for Phase 4 (v4.0 planning & shipping scripts)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRAMEWORK_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

VALIDATE_ROADMAP_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/validate_prompt_roadmap.mjs"
SCORE_IDEA_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/score_idea.py"
CHANGELOG_HELPER_SCRIPT="${FRAMEWORK_ROOT}/src/skills/san_ai/scripts/changelog_helper.sh"

echo "============================================================"
echo "TEST SUITE : PHASE 4 (san_ai plan & ship SCRIPTS)"
echo "============================================================"

TMP_TEST_DIR="$(mktemp -d /tmp/test_san_phase4_XXXXXX)"
cleanup() {
  rm -rf "${TMP_TEST_DIR}"
}
trap cleanup EXIT
cd "${TMP_TEST_DIR}"

# ------------------------------------------------------------------------------
# TEST 1 : validate_prompt_roadmap.mjs
# ------------------------------------------------------------------------------
echo "--- [1/3] Test validate_prompt_roadmap.mjs ---"

cat << 'EOF' > bad_roadmap.md
# Rough Notes
Some ideas with no phases or prompts.
EOF

set +e
node "${VALIDATE_ROADMAP_SCRIPT}" bad_roadmap.md --json > bad_roadmap.json 2>&1
BAD_CODE=$?
set -e

if [[ "${BAD_CODE}" -eq 0 ]]; then
  echo "[-] FAIL: validate_prompt_roadmap.mjs should reject an incomplete roadmap."
  cat bad_roadmap.json
  exit 1
fi
echo "  [OK] Invalid roadmap rejected (exit code: ${BAD_CODE})."

cat << 'EOF' > good_roadmap.md
# Checkout Redesign Prompt-Roadmap

- **Goal:** Simplify checkout and reduce drop-off.
- **External skills:** `impeccable`

## Baseline & Scope
Current checkout has 4 steps and duplicate form validation.

## Pre-Mortem
- **Risk:** Payment retry creates duplicate order -> **Check:** Enforce idempotency key test.

## Phase 1: Critique & Baseline
- [ ] Capture current checkout metrics and screens.

### Copy-Paste Prompt (Phase 1)
```text
/impeccable critique src/checkout/
Capture the top UX friction points and verify mobile viewport overflow.
```

- **Verification gate:** `npm test` exits 0 and critique notes are saved.

## Phase 2: Implement & Verify
- [ ] Apply simplified single-column checkout layout.

### Copy-Paste Prompt (Phase 2)
```text
Apply the approved simplification to src/checkout/ and add Playwright checks.
```

- **Verification gate:** `npx playwright test checkout.spec.ts` passes cleanly.
EOF

node "${VALIDATE_ROADMAP_SCRIPT}" good_roadmap.md --json > good_roadmap.json 2>&1
if ! grep -q '"valid": true' good_roadmap.json; then
  echo "[-] FAIL: valid Prompt-Roadmap did not pass validation."
  cat good_roadmap.json
  exit 1
fi
echo "  [OK] Valid Prompt-Roadmap accepted."

# ------------------------------------------------------------------------------
# TEST 2 : score_idea.py
# ------------------------------------------------------------------------------
echo "--- [2/3] Test score_idea.py ---"

python3 "${SCORE_IDEA_SCRIPT}" --profile cli_devtools --impact 9.0 --effort 8.5 --fit 8.0 --risk 8.5 --json > score_ok.json
if ! grep -q '"GO_PRIORITY"' score_ok.json; then
  echo "[-] FAIL: score_idea.py did not emit GO_PRIORITY for strong scores."
  cat score_ok.json
  exit 1
fi

set +e
python3 "${SCORE_IDEA_SCRIPT}" --profile cli_devtools --impact 9.0 --effort 8.5 --fit 2.0 --risk 8.5 --json > score_veto.json
VETO_CODE=$?
set -e
if ! grep -q '"NO_GO_VETO"' score_veto.json; then
  echo "[-] FAIL: score_idea.py did not trigger NO_GO_VETO on fit=2.0 (exit=${VETO_CODE})."
  cat score_veto.json
  exit 1
fi
echo "  [OK] score_idea.py GO_PRIORITY and NO_GO_VETO verified."

# ------------------------------------------------------------------------------
# TEST 3 : changelog_helper.sh
# ------------------------------------------------------------------------------
echo "--- [3/3] Test changelog_helper.sh ---"

cat << 'EOF' > test_CHANGELOG.md
# CHANGELOG

## [Unreleased]

### Added

## [0.1.0] - 2026-10-23
### Added
- Initial release
EOF

bash "${CHANGELOG_HELPER_SCRIPT}" --file test_CHANGELOG.md --type Added --desc "New verified v4 feature" > test_changelog.log 2>&1

if ! grep -q "New verified v4 feature" test_CHANGELOG.md; then
  echo "[-] FAIL: changelog entry missing from test_CHANGELOG.md!"
  cat test_CHANGELOG.md
  exit 1
fi
echo "  [OK] Keep a Changelog insertion verified."

echo "[SUCCESS] ALL PHASE 4 TESTS PASSED!"
