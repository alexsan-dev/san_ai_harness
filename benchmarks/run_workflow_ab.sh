#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
FIXTURE_DIR="${SCRIPT_DIR}/ab_workflow/fixture"
PROMPT_FILE="${SCRIPT_DIR}/ab_workflow/PROMPT.md"
GRADER="${SCRIPT_DIR}/ab_workflow/grade.mjs"
CLI_BIN="${ROOT_DIR}/src/cli/index.js"
RESULTS_FILE="${SCRIPT_DIR}/results/workflow-ab.json"

RUNNER="${BENCH_RUNNER:-auto}"
MODEL="${BENCH_MODEL:-}"
TIMEOUT_SEC="${BENCH_TIMEOUT:-240}"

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
  if command -v agy >/dev/null 2>&1; then
    echo "agy"
  elif command -v opencode >/dev/null 2>&1; then
    echo "opencode"
  elif [[ -x "${HOME}/.opencode/bin/opencode" ]]; then
    echo "${HOME}/.opencode/bin/opencode"
  else
    echo ""
  fi
}

BIN="$(detect_runner)"
if [[ -z "${BIN}" ]]; then
  echo "[WORKFLOW-AB] No LLM runner (agy or opencode) found in PATH." >&2
  exit 2
fi

TMP_WORK="$(mktemp -d /tmp/san-workflow-ab-XXXXXX)"
trap 'rm -rf "${TMP_WORK}"' EXIT

ARM_A="${TMP_WORK}/arm-a-baseline"
ARM_B="${TMP_WORK}/arm-b-harness"

setup_repo() {
  local dest="$1"
  cp -r "${FIXTURE_DIR}" "${dest}"
  git -C "${dest}" init -q
  git -C "${dest}" config user.name "SAN Bench"
  git -C "${dest}" config user.email "bench@example.com"
  git -C "${dest}" add .
  git -C "${dest}" commit -m "chore: initial invoice API fixture" -q
}

setup_repo "${ARM_A}"
setup_repo "${ARM_B}"

# Arm B gets SAN AI Harness v4.0 initialized before the exact same prompt
node "${CLI_BIN}" init --local --all --dir="${ARM_B}" > "${TMP_WORK}/arm-b-init.log" 2>&1
if [[ -n "$(git -C "${ARM_B}" status --porcelain)" ]]; then
  git -C "${ARM_B}" add AGENTS.md .gitignore
  git -C "${ARM_B}" commit -m "chore: initialize san_ai_harness v4.0" -q || true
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
    echo "[WORKFLOW-AB] ${label} exited with code ${exit_code} ($((end_s - start_s))s). Last log lines:" >&2
    tail -n 10 "${log_file}" >&2 || true
  fi
  echo "${exit_code}:$((end_s - start_s))"
}

echo "=== SAN AI Harness v4.0 — Tier 2 Workflow A/B Benchmark ==="
echo "Runner  : ${BIN}"
echo "Timeout : ${TIMEOUT_SEC}s per arm"
echo "Workdir : ${TMP_WORK}"
echo ""

BASELINE_FIXTURE="$(node "${GRADER}" --dir="${FIXTURE_DIR}" --json)"
RES_A="$(run_arm arm-a "${ARM_A}")"
RES_B="$(run_arm arm-b "${ARM_B}")"

GRADE_A="$(node "${GRADER}" --dir="${ARM_A}" --json)"
GRADE_B="$(node "${GRADER}" --dir="${ARM_B}" --json)"

mkdir -p "$(dirname "${RESULTS_FILE}")"
python3 - "${RESULTS_FILE}" "${BIN}" "${MODEL}" "${RES_A}" "${RES_B}" "${BASELINE_FIXTURE}" "${GRADE_A}" "${GRADE_B}" << 'PYEOF'
import datetime, json, sys

out_path = sys.argv[1]
runner = sys.argv[2]
model = sys.argv[3] or "default"
res_a = sys.argv[4].split(':')
res_b = sys.argv[5].split(':')
gf = json.loads(sys.argv[6])
ga = json.loads(sys.argv[7])
gb = json.loads(sys.argv[8])

payload = {
    "benchmark": "tier2-workflow-ab-invoice-api",
    "date": datetime.date.today().isoformat(),
    "runner": runner,
    "model": model,
    "fixtureScore": gf["totalScore"],
    "maxScore": gf["maxScore"],
    "armA": {
        "label": "Baseline (No Harness)",
        "exitCode": int(res_a[0]),
        "durationSeconds": int(res_a[1]),
        "totalScore": ga["totalScore"],
        "checks": ga["checks"],
    },
    "armB": {
        "label": "With SAN AI Harness v4.0",
        "exitCode": int(res_b[0]),
        "durationSeconds": int(res_b[1]),
        "totalScore": gb["totalScore"],
        "checks": gb["checks"],
    },
}

with open(out_path, "w", encoding="utf-8") as f:
    json.dump(payload, f, indent=2)
    f.write("\n")

print(f"Starter fixture baseline: {gf['totalScore']}/{gf['maxScore']}\n")
print("| Metric / Criterion | Baseline (No Harness) | With SAN AI Harness v4.0 |")
print("| :--- | :--- | :--- |")
print(f"| Runner Exit / Duration | exit {res_a[0]} ({res_a[1]}s) | exit {res_b[0]} ({res_b[1]}s) |")
print(f"| **Total Score** | **{ga['totalScore']}/{ga['maxScore']}** | **{gb['totalScore']}/{gb['maxScore']}** |")

by_name_b = {c['criterion']: c for c in gb['checks']}
for ca in ga['checks']:
    cb = by_name_b[ca['criterion']]
    print(f"| {ca['criterion']} | {ca['score']}/{ca['maxScore']} ({ca['details']}) | {cb['score']}/{cb['maxScore']} ({cb['details']}) |")
print(f"\nSaved JSON: {out_path}")
PYEOF
