#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 4 — HARDENED SCRIPTS & QUALITY GATES (v4.0)
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"

PASSED_TESTS=0
FAILED_TESTS=0
TMP_WORKSPACES=()

cleanup() {
  for dir in "${TMP_WORKSPACES[@]}"; do
    [ -d "$dir" ] && rm -rf "$dir"
  done
}
trap cleanup EXIT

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
echo "  TEST PHASE 4 : HARDENED SCRIPTS & QUALITY GATES (v4.0)"
echo "======================================================================"

info "1. qa_security_gate.sh (fail-closed & DB secret scanning)"
QA_GATE="${ROOT_DIR}/src/skills/san_ai/scripts/qa_security_gate.sh"
assert_true "qa_security_gate.sh executable" '[ -x "${QA_GATE}" ]'

TMP_EMPTY=$(mktemp -d); TMP_WORKSPACES+=("$TMP_EMPTY")
(cd "$TMP_EMPTY" && git init -q && echo '{"name":"t"}' > package.json)
assert_true "qa_security_gate.sh fails on repo with no test" '(cd "$TMP_EMPTY" && ! bash "${QA_GATE}" >/dev/null 2>&1)'

TMP_SECRET=$(mktemp -d); TMP_WORKSPACES+=("$TMP_SECRET")
(cd "$TMP_SECRET" && git init -q && echo 'DATABASE_URL="postgres://admin:superSecretPass42@db.internal:5432/prod"' > config.env && echo '{"name":"s","scripts":{"test":"exit 0"}}' > package.json)
QA_OUT=$(cd "$TMP_SECRET" && bash "${QA_GATE}" 2>&1 || true)
assert_true "qa_security_gate.sh flags DB URL credentials" 'echo "$QA_OUT" | grep -qiE "secret|ALERTE SÉCURITÉ|database"'

info "2. backend_quality_gate.sh (fail-closed & multi-stack)"
BACKEND_GATE="${ROOT_DIR}/src/skills/san_ai/scripts/backend_quality_gate.sh"
assert_true "backend_quality_gate.sh executable" '[ -x "${BACKEND_GATE}" ]'
TMP_NOSTACK=$(mktemp -d); TMP_WORKSPACES+=("$TMP_NOSTACK")
assert_true "backend_quality_gate.sh fails on empty dir" '(cd "$TMP_NOSTACK" && ! bash "${BACKEND_GATE}" >/dev/null 2>&1)'

TMP_NODE=$(mktemp -d); TMP_WORKSPACES+=("$TMP_NODE")
(cd "$TMP_NODE" && echo '{"name":"api","dependencies":{"express":"^4.18.0"},"scripts":{"test":"exit 0"}}' > package.json)
assert_true "backend_quality_gate.sh passes clean Node backend" '(cd "$TMP_NODE" && bash "${BACKEND_GATE}" >/dev/null 2>&1)'

info "3. front_quality_gate.sh & e2e_verification_gate.sh & verify_gate.sh"
FRONT_GATE="${ROOT_DIR}/src/skills/san_ai/scripts/front_quality_gate.sh"
E2E_GATE="${ROOT_DIR}/src/skills/san_ai/scripts/e2e_verification_gate.sh"
VERIFY_GATE="${ROOT_DIR}/src/skills/san_ai/scripts/verify_gate.sh"
assert_true "front/e2e/verify gates executable" '[ -x "${FRONT_GATE}" ] && [ -x "${E2E_GATE}" ] && [ -x "${VERIFY_GATE}" ]'
assert_true "front_quality_gate.sh has no || true masking audit" '! grep -E "(npm|pnpm) audit.*\|\| true" "${FRONT_GATE}"'

TMP_FRONT=$(mktemp -d); TMP_WORKSPACES+=("$TMP_FRONT")
mkdir -p "$TMP_FRONT/src"
echo '{"name":"f","scripts":{"test":"exit 0"}}' > "$TMP_FRONT/package.json"
cat << 'EOF' > "$TMP_FRONT/src/Leak.tsx"
import React, { useEffect } from 'react';
export const Leak = () => { useEffect(() => { window.addEventListener('resize', () => {}); }, []); return <div>x</div>; };
EOF
FRONT_OUT=$(cd "$TMP_FRONT" && bash "${FRONT_GATE}" 2>&1 || true)
assert_true "front_quality_gate.sh detects useEffect leak" 'echo "$FRONT_OUT" | grep -qiE "fuite|addEventListener|cleanup"'

assert_true "e2e_verification_gate.sh fails on empty dir" '(cd "$TMP_NOSTACK" && ! bash "${E2E_GATE}" >/dev/null 2>&1)'
assert_true "verify_gate.sh fails on empty dir" '(cd "$TMP_NOSTACK" && ! bash "${VERIFY_GATE}" >/dev/null 2>&1)'

info "4. score_idea.py (universal English + legacy aliases)"
SCORE_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/score_idea.py"
assert_true "score_idea.py exists" '[ -f "${SCORE_SCRIPT}" ]'
CLI_SCORE=$(python3 "${SCORE_SCRIPT}" --profile cli_devtools --impact 9.0 --effort 8.5 --fit 8.0 --risk 8.5 --json)
assert_true "cli_devtools returns GO_PRIORITY without regional bias" \
  'echo "${CLI_SCORE}" | grep -q "\"status\": \"GO_PRIORITY\"" && ! echo "${CLI_SCORE}" | grep -qiE "MoMo|3G|Brazzaville"'

CLI_VETO=$(python3 "${SCORE_SCRIPT}" --profile cli_devtools --impact 9.0 --effort 8.5 --terrain 2.0 --risques 8.5 --json 2>/dev/null || true)
assert_true "legacy --terrain/--risques aliases trigger FIT VETO TRIGGERED" \
  'echo "${CLI_VETO}" | grep -q "FIT VETO TRIGGERED"'

info "5. validate_prompt_roadmap.mjs"
VAL_PR="${ROOT_DIR}/src/skills/san_ai/scripts/validate_prompt_roadmap.mjs"
assert_true "validate_prompt_roadmap.mjs executable and valid syntax" '[ -x "${VAL_PR}" ] && node --check "${VAL_PR}"'

info "6. git_ai_hygiene.sh (reversible backup & AGENTS.md sanctuary)"
HYGIENE_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/git_ai_hygiene.sh"
TMP_GIT=$(mktemp -d); TMP_WORKSPACES+=("$TMP_GIT")
(
  cd "$TMP_GIT"
  git init -q
  echo "SOVEREIGN AGENTS" > AGENTS.md
  echo "LEGACY CLAUDE" > CLAUDE.md
  echo "LEGACY CURSOR" > .cursorrules
  bash "${HYGIENE_SCRIPT}" >/dev/null 2>&1
)
assert_true "git_ai_hygiene.sh preserves AGENTS.md and archives CLAUDE.md/.cursorrules" \
  '[ -f "${TMP_GIT}/AGENTS.md" ] && grep -q "SOVEREIGN AGENTS" "${TMP_GIT}/AGENTS.md" && [ ! -f "${TMP_GIT}/CLAUDE.md" ] && [ ! -f "${TMP_GIT}/.cursorrules" ] && find "${TMP_GIT}/.agents/backups/legacy-ai-configs/" -name "CLAUDE.md" | grep -q CLAUDE.md'

info "7. infra_health_check.sh & export_png.mjs (zero alexsan.pro hardcode)"
INFRA_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/infra_health_check.sh"
EXPORT_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/export_png.mjs"
assert_true "infra_health_check.sh executable with zero alexsan.pro" '[ -x "${INFRA_SCRIPT}" ] && ! grep -q "alexsan\.pro" "${INFRA_SCRIPT}"'
assert_true "infra_health_check.sh --local exits 0" 'bash "${INFRA_SCRIPT}" --local >/dev/null 2>&1'
assert_true "export_png.mjs executable with zero alexsan.pro" '[ -x "${EXPORT_SCRIPT}" ] && ! grep -q "alexsan\.pro" "${EXPORT_SCRIPT}"'

info "8. New /san_ai scripts: detect_context_probes.mjs, render_plan_html.mjs, render_handover.mjs"
PROBES_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/detect_context_probes.mjs"
PLAN_HTML_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/render_plan_html.mjs"
HANDOVER_SCRIPT="${ROOT_DIR}/src/skills/san_ai/scripts/render_handover.mjs"
assert_true "3 new /san_ai scripts are executable & valid syntax" \
  '[ -x "${PROBES_SCRIPT}" ] && [ -x "${PLAN_HTML_SCRIPT}" ] && [ -x "${HANDOVER_SCRIPT}" ] && node --check "${PROBES_SCRIPT}" && node --check "${PLAN_HTML_SCRIPT}" && node --check "${HANDOVER_SCRIPT}"'

TMP_NEW=$(mktemp -d); TMP_WORKSPACES+=("$TMP_NEW")
mkdir -p "${TMP_NEW}/.agents/skills/impeccable" "${TMP_NEW}/.github/workflows" "${TMP_NEW}/docs/diagrams"
echo '{"name":"demo-app","dependencies":{"next":"15.0.0"}}' > "${TMP_NEW}/package.json"
echo "name: CI" > "${TMP_NEW}/.github/workflows/ci.yml"
PROBES_OUT=$(cd "${TMP_NEW}" && node "${PROBES_SCRIPT}" --json)
assert_true "detect_context_probes.mjs scans local stack, CI & external skills without remote exec" \
  'echo "${PROBES_OUT}" | node -e "const d=JSON.parse(require(\"fs\").readFileSync(0,\"utf8\")); if(d.remoteExecuted!==false) process.exit(1); if(!JSON.stringify(d).includes(\"impeccable\")) process.exit(1);"'

cat << 'EOF' > "${TMP_NEW}/PLAN.md"
# Sample Feature Plan
- **Goal:** Ship idempotent webhook retries.

## Baseline & Scope
Webhook handler lacks idempotency keys.

## Pre-Mortem
| Risk | Mitigation | Verification |
| :--- | :--- | :--- |
| Duplicate charge | Unique key constraint | Replay test exits 0 |

## Decision Matrix
| Option | Impact | Effort | Fit | Risk | Total |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Outbox + Redis | 9 | 7 | 9 | 8 | 33 |

## Wave 1: Implementation
- [ ] Add migration and unique index.

### Copy-Paste Prompt (Wave 1)
```text
/san_ai build Implement idempotent webhook key table and replay test.
```
EOF
node "${PLAN_HTML_SCRIPT}" "${TMP_NEW}/PLAN.md" --out="${TMP_NEW}/PLAN.html" >/dev/null
assert_true "render_plan_html.mjs emits standalone HTML with SVG, Pre-Mortem & Copy prompt button" \
  '[ -f "${TMP_NEW}/PLAN.html" ] && grep -q "<svg" "${TMP_NEW}/PLAN.html" && grep -q "Pre-Mortem" "${TMP_NEW}/PLAN.html" && grep -qi "copy" "${TMP_NEW}/PLAN.html" && ! grep -q "https://cdn" "${TMP_NEW}/PLAN.html"'

FAKE_SECRET="sk_""live_""SyntheticTestSecret987654"
printf '# Leak\ntoken=%s\n' "${FAKE_SECRET}" > "${TMP_NEW}/docs/01-leak.md"
set +e
node "${HANDOVER_SCRIPT}" --dir="${TMP_NEW}/docs" --out-html="${TMP_NEW}/handover/HANDOVER.html" --no-pdf > "${TMP_NEW}/ho_fail.log" 2>&1
HO_RC=$?
set -e
assert_true "render_handover.mjs fails closed on live secret ([ERR_HANDOVER_SECRET])" \
  '[ "${HO_RC}" -eq 1 ] && grep -q "ERR_HANDOVER_SECRET" "${TMP_NEW}/ho_fail.log" && [ ! -f "${TMP_NEW}/handover/HANDOVER.html" ]'

rm -f "${TMP_NEW}/docs/01-leak.md"
printf '# Architecture\nService layers and runbooks.\n' > "${TMP_NEW}/docs/01-architecture.md"
printf '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40"><rect width="100" height="40"/></svg>\n' > "${TMP_NEW}/docs/diagrams/layers.svg"
node "${HANDOVER_SCRIPT}" --dir="${TMP_NEW}/docs" --out-html="${TMP_NEW}/handover/HANDOVER.html" --no-pdf >/dev/null
assert_true "render_handover.mjs emits clean HANDOVER.html with inline SVG" \
  '[ -f "${TMP_NEW}/handover/HANDOVER.html" ] && grep -q "<svg" "${TMP_NEW}/handover/HANDOVER.html" && grep -q "Architecture" "${TMP_NEW}/handover/HANDOVER.html"'

if node -e "import('playwright').then(()=>process.exit(0)).catch(()=>process.exit(1))" 2>/dev/null; then
  node "${HANDOVER_SCRIPT}" --dir="${TMP_NEW}/docs" --out-html="${TMP_NEW}/handover-pdf/HANDOVER.html" --out-pdf="${TMP_NEW}/handover-pdf/HANDOVER.pdf" >/dev/null 2>&1 || true
  if [ -f "${TMP_NEW}/handover-pdf/HANDOVER.pdf" ]; then
    assert_true "render_handover.mjs generated A4 HANDOVER.pdf via Playwright" '[ -s "${TMP_NEW}/handover-pdf/HANDOVER.pdf" ]'
  else
    info "Playwright Chromium not ready — PDF generation skipped"
  fi
else
  info "Playwright not installed — PDF generation skipped (CI-safe)"
fi

echo "======================================================================"
echo "  PHASE 4 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
