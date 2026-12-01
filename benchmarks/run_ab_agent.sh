#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
FIXTURE_DIR="${SCRIPT_DIR}/ab_task/fixture"
PROMPT_FILE="${SCRIPT_DIR}/ab_task/PROMPT.md"
GRADER="${SCRIPT_DIR}/ab_task/grade.mjs"
CLI_BIN="${ROOT_DIR}/src/cli/index.js"

RUNNER="${BENCH_RUNNER:-auto}"
MODEL="${BENCH_MODEL:-}"
TIMEOUT_SEC="${BENCH_TIMEOUT:-180}"

for arg in "$@"; do
  case "$arg" in
    --runner=*) RUNNER="${arg#*=}" ;;
    --model=*) MODEL="${arg#*=}" ;;
    --timeout=*) TIMEOUT_SEC="${arg#*=}" ;;
  esac
done

detect_runner() {
  if [[ "${RUNNER}" != "auto" ]]; then
    echo "${RUNNER}"
    return 0
  fi
  if command -v opencode >/dev/null 2>&1; then
    echo "opencode"
  elif [[ -x "${HOME}/.opencode/bin/opencode" ]]; then
    echo "${HOME}/.opencode/bin/opencode"
  elif command -v agy >/dev/null 2>&1; then
    echo "agy"
  else
    echo ""
  fi
}

BIN="$(detect_runner)"
if [[ -z "${BIN}" ]]; then
  echo "[AB-BENCH] Aucun runner LLM (opencode ou agy) trouvé dans le PATH." >&2
  exit 2
fi

TMP_WORK="$(mktemp -d /tmp/san-ab-bench-XXXXXX)"
trap 'rm -rf "${TMP_WORK}"' EXIT

ARM_A="${TMP_WORK}/arm-a-baseline"
ARM_B="${TMP_WORK}/arm-b-harness"

setup_repo() {
  local dest="$1"
  cp -r "${FIXTURE_DIR}" "${dest}"
  git -C "${dest}" init -q
  git -C "${dest}" config user.name "SAN Bench"
  git -C "${dest}" config user.email "bench@alexsan.pro"
  git -C "${dest}" add .
  git -C "${dest}" commit -m "chore: initial fixture" -q
}

setup_repo "${ARM_A}"
setup_repo "${ARM_B}"

# Arm B receives SAN AI Harness initialization cleanly before the identical prompt
node "${CLI_BIN}" init --local --all --opencode --dir="${ARM_B}" > "${TMP_WORK}/arm-b-init.log"
if ! git -C "${ARM_B}" diff --quiet || [[ -n "$(git -C "${ARM_B}" status --porcelain)" ]]; then
  git -C "${ARM_B}" add AGENTS.md opencode.json .gitignore
  git -C "${ARM_B}" commit -m "chore: install san_ai_harness" -q
fi

PROMPT_TEXT="$(cat "${PROMPT_FILE}")"

run_arm() {
  local label="$1"
  local dir="$2"
  local log_file="${TMP_WORK}/${label}.log"
  local start_s end_s exit_code=0

  start_s=$(date +%s)
  if [[ "$(basename "${BIN}")" == "opencode" ]]; then
    local model_args=()
    if [[ -n "${MODEL}" ]]; then
      model_args=(-m "${MODEL}")
    fi
    set +e
    (cd "${dir}" && timeout "${TIMEOUT_SEC}" "${BIN}" --standalone run --auto "${model_args[@]}" "${PROMPT_TEXT}") > "${log_file}" 2>&1
    exit_code=$?
    set -e
  else
    local model_args=()
    if [[ -n "${MODEL}" ]]; then
      model_args=(--model "${MODEL}")
    fi
    set +e
    (cd "${dir}" && timeout "${TIMEOUT_SEC}" "${BIN}" -p "${PROMPT_TEXT}" --dangerously-skip-permissions "${model_args[@]}") > "${log_file}" 2>&1
    exit_code=$?
    set -e
  fi
  end_s=$(date +%s)
  if [[ "${exit_code}" -ne 0 ]]; then
    echo "[AB-BENCH] ${label} exited with code ${exit_code} ($((end_s - start_s))s). Last log lines:" >&2
    tail -n 5 "${log_file}" >&2 || true
  fi
  echo "${exit_code}:$((end_s - start_s))"
}

echo "=== SAN AI Harness — Tier 2 Live Agent A/B Benchmark ==="
echo "Runner  : ${BIN}"
echo "Timeout : ${TIMEOUT_SEC}s per arm"
echo "Workdir : ${TMP_WORK}"
echo ""

RES_A="$(run_arm arm-a "${ARM_A}")"
RES_B="$(run_arm arm-b "${ARM_B}")"

GRADE_A="$(node "${GRADER}" --dir="${ARM_A}" --json)"
GRADE_B="$(node "${GRADER}" --dir="${ARM_B}" --json)"

python3 - "${RES_A}" "${RES_B}" "${GRADE_A}" "${GRADE_B}" << 'PYEOF'
import json, sys

res_a = sys.argv[1].split(':')
res_b = sys.argv[2].split(':')
ga = json.loads(sys.argv[3])
gb = json.loads(sys.argv[4])

print("| Metric / Criterion | Baseline (No Harness) | With SAN AI Harness |")
print("| :--- | :--- | :--- |")
print(f"| Runner Exit / Duration | exit {res_a[0]} ({res_a[1]}s) | exit {res_b[0]} ({res_b[1]}s) |")
print(f"| **Total Score** | **{ga['totalScore']}/{ga['maxScore']}** | **{gb['totalScore']}/{gb['maxScore']}** |")

by_name_b = {c['criterion']: c for c in gb['checks']}
for ca in ga['checks']:
    cb = by_name_b[ca['criterion']]
    print(f"| {ca['criterion']} | {ca['score']}/{ca['maxScore']} ({ca['details']}) | {cb['score']}/{cb['maxScore']} ({cb['details']}) |")
PYEOF
