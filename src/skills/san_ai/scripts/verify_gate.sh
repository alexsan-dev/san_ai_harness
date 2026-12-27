#!/usr/bin/env bash
# ==============================================================================
# verify_gate.sh — Unified Fail-Closed Stage 1 Verification Runner (san_ai verify)
# Runs QA/security gate plus every auto-detected stack gate (backend, front, e2e).
# Fails closed if zero gates pass or any gate returns non-zero.
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOCS_URL="https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-quality-gate"

SKIP_E2E=0
for arg in "$@"; do
  case "$arg" in
    --skip-e2e) SKIP_E2E=1 ;;
    -h|--help)
      echo "Usage: bash verify_gate.sh [--skip-e2e]"
      exit 0
      ;;
    *)
      echo "[ERR_QUALITY_GATE] Unknown option: $arg" >&2
      echo "-> Fix: Run 'bash verify_gate.sh --help'." >&2
      echo "-> Docs: ${DOCS_URL}" >&2
      exit 1
      ;;
  esac
done

TOTAL_GATES=0
FAILED_GATES=0

run_gate() {
  local label="$1"
  local script="$2"
  shift 2
  echo "=== [san_ai verify] Running ${label} ==="
  TOTAL_GATES=$((TOTAL_GATES + 1))
  if ! bash "$script" "$@"; then
    FAILED_GATES=$((FAILED_GATES + 1))
    echo "[san_ai verify] FAILED: ${label}" >&2
  fi
}

# 1. Always run QA & security baseline
run_gate "qa_security_gate.sh" "${SCRIPT_DIR}/qa_security_gate.sh"

# 2. Backend gate when backend manifest exists
if [[ -f "composer.json" || -f "pyproject.toml" || -f "go.mod" ]]; then
  run_gate "backend_quality_gate.sh" "${SCRIPT_DIR}/backend_quality_gate.sh"
elif [[ -f "package.json" ]] && grep -qE '"(express|fastify|@nestjs/core|@adonisjs/core|koa|hono)"' package.json 2>/dev/null; then
  run_gate "backend_quality_gate.sh" "${SCRIPT_DIR}/backend_quality_gate.sh"
fi

# 3. Frontend gate when UI directories exist
if [[ -d "src/components" || -d "src/app" || -d "src/pages" || -d "app" || -d "pages" ]]; then
  run_gate "front_quality_gate.sh" "${SCRIPT_DIR}/front_quality_gate.sh"
fi

# 4. E2E / integration gate when Bruno or API tests exist (unless skipped)
if [[ "$SKIP_E2E" -eq 0 && ( -d "bruno" || -d "tests/e2e" || -f "playwright.config.ts" || -f "playwright.config.js" ) ]]; then
  run_gate "e2e_verification_gate.sh" "${SCRIPT_DIR}/e2e_verification_gate.sh"
fi

if [[ "$TOTAL_GATES" -eq 0 ]]; then
  echo "[ERR_QUALITY_GATE] Zero verification gates executed (TOTAL_GATES == 0)." >&2
  echo "-> Fix: Run verify_gate.sh from a repository root containing code and tests." >&2
  echo "-> Docs: ${DOCS_URL}" >&2
  exit 1
fi

if [[ "$FAILED_GATES" -gt 0 ]]; then
  echo "[ERR_QUALITY_GATE] ${FAILED_GATES}/${TOTAL_GATES} verification gate(s) failed." >&2
  echo "-> Fix: Fix every reported failure above and re-run verify_gate.sh." >&2
  echo "-> Docs: ${DOCS_URL}" >&2
  exit 1
fi

echo "[san_ai verify] PASS: ${TOTAL_GATES}/${TOTAL_GATES} mechanical gate(s) exited 0."
