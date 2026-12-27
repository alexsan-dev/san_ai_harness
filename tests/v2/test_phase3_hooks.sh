#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 3 — 3 HOOKS, 120K COMPACTION, RULE 5 SECRET GUARD & EXT SKILLS
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
HOOKS_DIR="${ROOT_DIR}/src/hooks"
SCRIPTS_DIR="${HOOKS_DIR}/scripts"
HOOK_LATENCY_MAX_MS="${HOOK_LATENCY_MAX_MS:-500}"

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

run_hook_timed() {
  local __out_var="$1"
  local __lat_var="$2"
  local __script="$3"
  local __payload="$4"
  local __result
  __result=$(node -e '
    const { spawnSync } = require("child_process");
    const t0 = performance.now();
    const res = spawnSync(process.execPath, [process.argv[1]], {
      input: process.argv[2],
      encoding: "utf8",
      stdio: ["pipe", "pipe", "inherit"],
    });
    const dt = Math.round(performance.now() - t0);
    process.stdout.write(dt + "\n" + (res.stdout || "") + "\n__SAN_HOOK_END__");
    if (res.error || res.status !== 0) process.exit(res.status || 1);
  ' "${__script}" "${__payload}")
  __result="${__result%$'\n__SAN_HOOK_END__'}"
  local __lat="${__result%%$'\n'*}"
  local __out="${__result#*$'\n'}"
  printf -v "${__lat_var}" '%s' "${__lat}"
  printf -v "${__out_var}" '%s' "${__out}"
}

echo "======================================================================"
echo "  TEST PHASE 3 : 3 HOOKS, RULE 5 SECRET GUARD & EXT SKILL DISCOVERY"
echo "======================================================================"

assert_true "hooks.json and 3 executable scripts exist" \
  '[ -f "${HOOKS_DIR}/hooks.json" ] && [ -x "${SCRIPTS_DIR}/session_start.mjs" ] && [ -x "${SCRIPTS_DIR}/pre_invocation.mjs" ] && [ -x "${SCRIPTS_DIR}/pre_tool_guard.mjs" ]'
assert_true "Legacy hooks removed (post_tool_indexer, stop_guard)" \
  '[ ! -f "${SCRIPTS_DIR}/post_tool_indexer.mjs" ] && [ ! -f "${SCRIPTS_DIR}/stop_guard.mjs" ]'
assert_true "hooks.json valid with SessionStart, PreInvocation, PreToolUse" \
  'python3 -m json.tool "${HOOKS_DIR}/hooks.json" >/dev/null && grep -q "SessionStart" "${HOOKS_DIR}/hooks.json" && grep -q "PreInvocation" "${HOOKS_DIR}/hooks.json" && grep -q "PreToolUse" "${HOOKS_DIR}/hooks.json" && ! grep -q "PostToolUse" "${HOOKS_DIR}/hooks.json"'

info "Testing session_start.mjs (v4.0 banner + external skill auto-discovery)"
TEMP_WS=$(mktemp -d /tmp/san-v4-session.XXXXXX)
mkdir -p "${TEMP_WS}/roadmaps" "${TEMP_WS}/.agents/rules" "${TEMP_WS}/.agents/skills/demo_ext_skill"
echo "# Active Test Roadmap" > "${TEMP_WS}/roadmaps/ACTIVE_V4.md"
echo 'PROJECT_PROFILE: "cli_devtools"' > "${TEMP_WS}/.agents/rules/PROJECT.md"
cat << 'EOF' > "${TEMP_WS}/.agents/skills/demo_ext_skill/SKILL.md"
---
name: demo_ext_skill
description: External companion skill
---
EOF

run_hook_timed SESSION_WS_OUT LATENCY "${SCRIPTS_DIR}/session_start.mjs" "{\"workspacePaths\":[\"${TEMP_WS}\"]}"
assert_true "session_start.mjs latency < ${HOOK_LATENCY_MAX_MS}ms (${LATENCY}ms)" '[ "${LATENCY}" -lt "${HOOK_LATENCY_MAX_MS}" ]'
assert_true "session_start.mjs emits v4.0 flow banner, roadmap, profile & external skill" \
  'echo "${SESSION_WS_OUT}" | python3 -c "import sys,json; msg=json.load(sys.stdin)[\"injectSteps\"][0][\"systemMessage\"][\"systemMessage\"]; assert \"[SAN AI HARNESS v4.0]\" in msg and \"4 workers (3 read-only)\" in msg and \"ACTIVE_V4.md\" in msg and \"cli_devtools\" in msg and \"demo_ext_skill\" in msg"'
rm -rf "${TEMP_WS}"

info "Testing pre_invocation.mjs (120k compaction guard)"
run_hook_timed PRE_NORMAL_OUT LAT_PRE "${SCRIPTS_DIR}/pre_invocation.mjs" '{"lastUserInput":"hello"}'
assert_true "Silent under 120k (${LAT_PRE}ms)" 'echo "${PRE_NORMAL_OUT}" | python3 -c "import sys,json; assert json.load(sys.stdin)[\"injectSteps\"] == []"'

PRE_FORCE=$(echo '{"forceCompactionCheckForTest": true}' | node "${SCRIPTS_DIR}/pre_invocation.mjs")
assert_true "Emits compaction reminder on threshold" 'echo "${PRE_FORCE}" | python3 -c "import sys,json; m=json.load(sys.stdin)[\"injectSteps\"][0][\"systemMessage\"][\"systemMessage\"]; assert \"[SAN HARNESS — COMPACTION 120K]\" in m and \"/compact\" in m"'

info "Testing pre_tool_guard.mjs (Rules 1-5 + controls)"
check_decision() {
  local payload="$1"
  echo "${payload}" | node "${SCRIPTS_DIR}/pre_tool_guard.mjs" | python3 -c "import sys,json; print(json.load(sys.stdin).get('decision',''))"
}

run_hook_timed ARCH_OUT LAT_PTG "${SCRIPTS_DIR}/pre_tool_guard.mjs" '{"toolCall":{"name":"write_file","args":{"Path":"roadmaps/archives/u.md","Content":"- [ ] todo"}}}'
assert_true "pre_tool_guard.mjs latency < ${HOOK_LATENCY_MAX_MS}ms (${LAT_PTG}ms)" '[ "${LAT_PTG}" -lt "${HOOK_LATENCY_MAX_MS}" ]'
assert_true "Rule 1 blocks incomplete archive" 'echo "${ARCH_OUT}" | grep -q "\"decision\": \"deny\""'
assert_true "Rule 1 allows complete archive (ask)" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"roadmaps/archives/d.md\",\"Content\":\"- [x] done\"}}}")" = "ask" ]'
assert_true "Rule 2 blocks Lorem ipsum in src/" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/App.tsx\",\"Content\":\"<p>Lorem ipsum</p>\"}}}")" = "deny" ]'
assert_true "Rule 3 blocks --passWithNoTests" '[ "$(check_decision "{\"toolCall\":{\"name\":\"run_command\",\"args\":{\"CommandLine\":\"npx jest --passWithNoTests\"}}}")" = "deny" ]'
assert_true "Rule 3 blocks npm test || true" '[ "$(check_decision "{\"toolCall\":{\"name\":\"run_command\",\"args\":{\"CommandLine\":\"npm test || true\"}}}")" = "deny" ]'
assert_true "Rule 3 blocks git commit --no-verify" '[ "$(check_decision "{\"toolCall\":{\"name\":\"run_command\",\"args\":{\"CommandLine\":\"git commit -m wip --no-verify\"}}}")" = "deny" ]'
assert_true "Rule 3 allows grep --passWithNoTests src/" '[ "$(check_decision "{\"toolCall\":{\"name\":\"run_command\",\"args\":{\"CommandLine\":\"grep --passWithNoTests src/\"}}}")" = "ask" ]'
assert_true "Rule 4 blocks expect(true).toBe(true)" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/a.test.ts\",\"Content\":\"expect(true).toBe(true);\"}}}")" = "deny" ]'
assert_true "Rule 4 blocks it.skip" '[ "$(check_decision "{\"toolCall\":{\"name\":\"edit_file\",\"args\":{\"Path\":\"src/a.spec.ts\",\"Replacement\":\"it.skip(\\\"x\\\", () => {});\"}}}")" = "deny" ]'
assert_true "Rule 4 allows real assertion" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/a.test.ts\",\"Content\":\"expect(add(1,2)).toBe(3);\"}}}")" = "ask" ]'

FAKE_KEY="sk_""live_""SyntheticKeyForTest9900"
FAKE_DB="postgres://prod_user:Sup3r""S3cret99@db.prod.internal:5432/app"
assert_true "Rule 5 blocks hardcoded live API key" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/billing.js\",\"Content\":\"const k = \\\"'"${FAKE_KEY}"'\\\";\"}}}")" = "deny" ]'
assert_true "Rule 5 blocks hardcoded production DB URL" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\"src/db.js\",\"Content\":\"const url = \\\"'"${FAKE_DB}"'\\\";\"}}}")" = "deny" ]'
assert_true "Rule 5 allows .env.example placeholder DB URL" '[ "$(check_decision "{\"toolCall\":{\"name\":\"write_file\",\"args\":{\"Path\":\".env.example\",\"Content\":\"DATABASE_URL=postgres://user:change-me@localhost:5432/app\"}}}")" = "ask" ]'
assert_true "Deny reason links TROUBLESHOOTING.md#err-guard-denied" 'echo "${ARCH_OUT}" | grep -q "TROUBLESHOOTING.md#err-guard-denied"'

if command -v agy >/dev/null 2>&1; then
  TMP_PLUGIN_DIR=$(mktemp -d /tmp/san-v4-hooks-val.XXXXXX)
  trap 'rm -rf "${TMP_PLUGIN_DIR}"' EXIT
  mkdir -p "${TMP_PLUGIN_DIR}/assets" "${TMP_PLUGIN_DIR}/hooks/scripts"
  cat << 'EOF' > "${TMP_PLUGIN_DIR}/plugin.json"
{
  "name": "san-ai-harness",
  "version": "4.0.0",
  "description": "SAN AI Harness v4.0 - 3 hooks",
  "logo": "assets/logo.svg"
}
EOF
  cp "${ROOT_DIR}/logos/logo_icon.svg" "${TMP_PLUGIN_DIR}/assets/logo.svg"
  cp "${HOOKS_DIR}/hooks.json" "${TMP_PLUGIN_DIR}/hooks.json"
  cp "${SCRIPTS_DIR}"/*.mjs "${TMP_PLUGIN_DIR}/hooks/scripts/"
  VAL_OUT=$(agy plugin validate "${TMP_PLUGIN_DIR}" --strict --json 2>/dev/null)
  VAL_EXIT=$?
  assert_true "agy plugin validate --strict --json exited 0 on hooks" '[ "${VAL_EXIT}" -eq 0 ]'
  HOOKS_DET=$(echo "${VAL_OUT}" | python3 -c "import sys,json; print(json.load(sys.stdin).get('components',{}).get('hooks',0))")
  FIND_BAD=$(echo "${VAL_OUT}" | python3 -c "import sys,json; print(len([f for f in json.load(sys.stdin).get('findings',[]) if f.get('severity') in ('error','warning')]))")
  assert_true "agy detected 1 hooks config with 0 errors/warnings" '[ "${HOOKS_DET}" -eq 1 ] && [ "${FIND_BAD}" -eq 0 ]'
else
  info "agy not in PATH — skipped"
fi

echo "======================================================================"
echo "  PHASE 3 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
