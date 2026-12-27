#!/usr/bin/env bash
# ==============================================================================
# TEST SUITE : PHASE 6 — CLI v4.0 (init, update v3->v4, doctor, models, flow)
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
CLI_INDEX="${ROOT_DIR}/src/cli/index.js"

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
echo "  TEST PHASE 6 : CLI v4.0 (init, update v3->v4, doctor, models, flow)"
echo "======================================================================"

PKG_VERSION=$(node -e "const pkg = JSON.parse(fs.readFileSync('${ROOT_DIR}/package.json', 'utf8')); console.log(pkg.version);")
WHATS_NEW_VERSION=$(node --input-type=module -e "import { pathToFileURL } from 'node:url'; const m = await import(pathToFileURL(process.argv[1]).href); console.log(m.LATEST_WHATS_NEW_VERSION);" "${ROOT_DIR}/src/cli/whats_new.js")

assert_true "package.json is valid SemVer v4.x (${PKG_VERSION})" '[[ "${PKG_VERSION}" =~ ^4\.[0-9]+\.[0-9]+ ]]'
assert_true "CLI --version matches ${PKG_VERSION}" 'node "${CLI_INDEX}" --version | grep -qF "${PKG_VERSION}"'
assert_true "CLI whats-new shows v${WHATS_NEW_VERSION}" 'node "${CLI_INDEX}" whats-new | grep -qF "What'\''s New on san_ai_harness v${WHATS_NEW_VERSION}"'
assert_true "CLI --help documents flow, whats-new, models, --compaction, --light" \
  'HELP=$(node "${CLI_INDEX}" --help); echo "$HELP" | grep -q "flow" && echo "$HELP" | grep -q "whats-new" && echo "$HELP" | grep -q "models" && echo "$HELP" | grep -q "\-\-compaction" && echo "$HELP" | grep -q "\-\-light"'

TMP_BASE="$(mktemp -d)"
trap 'rm -rf "${TMP_BASE}"' EXIT

# 1. init --local
info "1. init --local --all on clean repo with legacy residues"
TMP_LOCAL="${TMP_BASE}/local"
mkdir -p "${TMP_LOCAL}/.cursor" "${TMP_LOCAL}/.agents"
git -C "${TMP_LOCAL}" init -q
echo "legacy cursor" > "${TMP_LOCAL}/.cursorrules"
echo "legacy claude" > "${TMP_LOCAL}/CLAUDE.md"
echo '{"k":"v"}' > "${TMP_LOCAL}/.cursor/settings.json"
echo '{"rules":["BRAND"]}' > "${TMP_LOCAL}/.agents/rules.json"

INIT_OUT=$(node "${CLI_INDEX}" init --local --all --dir="${TMP_LOCAL}")
assert_true "init --local completes with v${PKG_VERSION} banner" 'echo "${INIT_OUT}" | grep -qF "SAN AI HARNESS v${PKG_VERSION} INSTALLED!"'
assert_true "1 unified skill (san_ai) deployed" '[ "$(find "${TMP_LOCAL}/.agents/skills" -mindepth 1 -maxdepth 1 -type d | wc -l)" -eq 1 ] && [ -d "${TMP_LOCAL}/.agents/skills/san_ai" ]'
assert_true "4 focused workers deployed" '[ "$(find "${TMP_LOCAL}/.agents/agents" -type f -name "san-*.md" | wc -l)" -eq 4 ]'
assert_true "3 canonical rules deployed (PROJECT, PRODUCT, API)" \
  '[ "$(find "${TMP_LOCAL}/.agents/rules" -type f -name "*.md" | wc -l)" -eq 3 ] && [ -f "${TMP_LOCAL}/.agents/rules/PROJECT.md" ] && [ -f "${TMP_LOCAL}/.agents/rules/PRODUCT.md" ] && [ -f "${TMP_LOCAL}/.agents/rules/API.md" ]'
assert_true "3 hooks executable & no legacy cache/hooks/rules.json" \
  '[ -x "${TMP_LOCAL}/.agents/hooks/scripts/session_start.mjs" ] && [ -x "${TMP_LOCAL}/.agents/hooks/scripts/pre_invocation.mjs" ] && [ -x "${TMP_LOCAL}/.agents/hooks/scripts/pre_tool_guard.mjs" ] && [ ! -e "${TMP_LOCAL}/.agents/cache" ] && [ ! -e "${TMP_LOCAL}/.agents/rules.json" ]'
assert_true "AGENTS.md < 4096 bytes & no frontmatter" \
  '[ "$(head -n 1 "${TMP_LOCAL}/AGENTS.md")" != "---" ] && [ "$(wc -c < "${TMP_LOCAL}/AGENTS.md")" -lt 4096 ]'
assert_true "Legacy residues backed up reversibly & Git isolated" \
  '[ ! -f "${TMP_LOCAL}/CLAUDE.md" ] && find "${TMP_LOCAL}/.agents/backups/legacy-ai-configs" -name "CLAUDE.md" | grep -q CLAUDE.md && grep -q "/\.agents/" "${TMP_LOCAL}/.gitignore"'

# 2. doctor (pass + fail cases)
info "2. doctor checks (PASS and FAIL detection)"
DOC_OK=$(node "${CLI_INDEX}" doctor --dir="${TMP_LOCAL}")
assert_true "doctor exits 0 with PASS (6/6 PILLARS GREEN)" 'echo "${DOC_OK}" | grep -q "PASS (6/6 PILLARS GREEN)"'

TMP_BROKEN="${TMP_BASE}/broken"
cp -r "${TMP_LOCAL}/." "${TMP_BROKEN}/"
rm -rf "${TMP_BROKEN}/.agents/agents"
set +e; DOC_A=$(node "${CLI_INDEX}" doctor --dir="${TMP_BROKEN}"); CODE_A=$?; set -e
assert_true "doctor fails when .agents/agents missing" '[ "${CODE_A}" -eq 1 ] && echo "${DOC_A}" | grep -q "FAIL (ISSUES DETECTED)"'

cp -r "${TMP_LOCAL}/.agents/agents" "${TMP_BROKEN}/.agents/"
python3 -c "import json; p='${TMP_BROKEN}/.agents/models.json'; d=json.load(open(p)); d['version']='3.0.2'; json.dump(d, open(p,'w'), indent=2)"
set +e; DOC_B=$(node "${CLI_INDEX}" doctor --dir="${TMP_BROKEN}"); CODE_B=$?; set -e
assert_true "doctor fails on models.json version mismatch" '[ "${CODE_B}" -eq 1 ] && echo "${DOC_B}" | grep -q "version mismatch"'

cp "${TMP_LOCAL}/.agents/models.json" "${TMP_BROKEN}/.agents/models.json"
printf '\n// drift\n' >> "${TMP_BROKEN}/.agents/hooks/scripts/pre_tool_guard.mjs"
set +e; DOC_C=$(node "${CLI_INDEX}" doctor --dir="${TMP_BROKEN}"); CODE_C=$?; set -e
assert_true "doctor fails on hook SHA-256 drift" '[ "${CODE_C}" -eq 1 ] && echo "${DOC_C}" | grep -q "out of sync"'

# 3. Full v3.0.2 -> v4.0.0 migration test
info "3. Explicit v3.0.2 -> v4.0.0 migration test (purges 23 obsolete skills & 7 obsolete agents)"
TMP_V3="${TMP_BASE}/v3_project"
git -C "${TMP_BASE}" init -q v3_project
mkdir -p "${TMP_V3}/.agents/rules" "${TMP_V3}/.agents/agents" "${TMP_V3}/.agents/cache" "${TMP_V3}/.agents/hooks/scripts"

OBSOLETE_SKILLS=(
  san_brainstorming san_planner san_executer san_subagent_manager
  san_qa_security_expert san_backend_expert san_ux_ui_expert san_designer
  san_design_tokens san_exporter san_devops_expert san_doc_keeper
  san_store_legal_expert san_searcher san_copywriter san_growth_expert
  san_cartographer san_transcriber
  san_init san_plan san_build san_verify san_ship
)
for s in "${OBSOLETE_SKILLS[@]}"; do
  mkdir -p "${TMP_V3}/.agents/skills/${s}"
  echo "# obsolete ${s}" > "${TMP_V3}/.agents/skills/${s}/SKILL.md"
done
# Custom user skill that MUST survive untouched
mkdir -p "${TMP_V3}/.agents/skills/my_custom_brand_skill"
echo -e "---\nname: my_custom_brand_skill\ndescription: User owned\n---\n# Keep me" > "${TMP_V3}/.agents/skills/my_custom_brand_skill/SKILL.md"

OBSOLETE_AGENTS=(
  san-researcher.md san-designer-worker.md san-coder-back.md
  san-coder-front.md san-qa-auditor.md san-ops-devops.md san-growth-legal.md
)
for a in "${OBSOLETE_AGENTS[@]}"; do
  echo "# obsolete ${a}" > "${TMP_V3}/.agents/agents/${a}"
done

# Custom user BRAND.md that MUST survive untouched
cat << 'EOF' > "${TMP_V3}/.agents/rules/BRAND.md"
# CLIENT BRAND V3
* Primary color: #123456
* Font: Cabinet Grotesk
EOF
echo -e "---\ntrigger: always_on\n---\n# Project\n* Argon2id hashing.\n* Routing: Argon -> REPO_MAP san_transcriber" > "${TMP_V3}/.agents/rules/PROJECT.md"
echo '{"version":"3.0.2","agy":{"orchestrator":"gemini-4-argon-high","executor":"gemini-4-hydrogen-xhigh"},"opencode":{"orchestrator":"opencode-go/mimo","executor":"opencode-go/qwen3.8-flash"}}' > "${TMP_V3}/.agents/models.json"
echo "# old map" > "${TMP_V3}/.agents/cache/REPO_MAP.md"
echo "// old" > "${TMP_V3}/.agents/hooks/scripts/post_tool_indexer.mjs"
echo '{"rules":["BRAND"]}' > "${TMP_V3}/.agents/rules.json"

UPD_OUT=$(node "${CLI_INDEX}" update --dir="${TMP_V3}")
assert_true "update prints v${PKG_VERSION} migration banner & What's New" \
  'echo "${UPD_OUT}" | grep -qF "UPGRADE & MIGRATION v${PKG_VERSION}" && echo "${UPD_OUT}" | grep -qF "What'\''s New on san_ai_harness v${WHATS_NEW_VERSION}"'

for s in "${OBSOLETE_SKILLS[@]}"; do
  assert_true "Obsolete skill ${s} purged" '[ ! -e "${TMP_V3}/.agents/skills/${s}" ]'
done
for a in "${OBSOLETE_AGENTS[@]}"; do
  assert_true "Obsolete agent ${a} purged" '[ ! -e "${TMP_V3}/.agents/agents/${a}" ]'
done

assert_true "Custom user BRAND.md preserved intact" 'grep -q "#123456" "${TMP_V3}/.agents/rules/BRAND.md" && grep -q "Cabinet Grotesk" "${TMP_V3}/.agents/rules/BRAND.md"'
assert_true "Custom user skill my_custom_brand_skill preserved intact" '[ -f "${TMP_V3}/.agents/skills/my_custom_brand_skill/SKILL.md" ]'
assert_true "1 unified skill (san_ai) + 1 custom skill present (2 total)" '[ "$(find "${TMP_V3}/.agents/skills" -mindepth 1 -maxdepth 1 -type d | wc -l)" -eq 2 ] && [ -d "${TMP_V3}/.agents/skills/san_ai" ]'
assert_true "4 focused workers present" '[ "$(find "${TMP_V3}/.agents/agents" -name "san-*.md" | wc -l)" -eq 4 ]'
assert_true "models.json migrated to inherit-user-model & v${PKG_VERSION}" \
  'python3 -c "import json; d=json.load(open(\"${TMP_V3}/.agents/models.json\")); assert d[\"version\"]==\"${PKG_VERSION}\" and d[\"agy\"][\"orchestrator\"]==\"inherit-user-model\" and d[\"opencode\"][\"orchestrator\"]==\"inherit-user-model\""'
assert_true "doctor validates migrated v3->v4 repo (PASS 6/6)" 'node "${CLI_INDEX}" doctor --dir="${TMP_V3}" | grep -q "PASS (6/6 PILLARS GREEN)"'

# 4. init --global + agy plugin validate
info "4. init --global and agy plugin validate"
TMP_GLOBAL="${TMP_BASE}/global"
mkdir -p "${TMP_GLOBAL}"
node "${CLI_INDEX}" init --global --all --dir="${TMP_GLOBAL}" | grep -q "GLOBAL PLUGIN PACKAGING"
assert_true "Global plugin contains 1 skill (san_ai), 4 agents, 3 rules, hooks.json, plugin.json" \
  '[ "$(find "${TMP_GLOBAL}/skills" -mindepth 1 -maxdepth 1 -type d | wc -l)" -eq 1 ] && [ -d "${TMP_GLOBAL}/skills/san_ai" ] && [ "$(find "${TMP_GLOBAL}/agents" -name "san-*.md" | wc -l)" -eq 4 ] && [ "$(find "${TMP_GLOBAL}/rules" -name "*.md" | wc -l)" -eq 3 ] && [ -f "${TMP_GLOBAL}/hooks.json" ] && [ -f "${TMP_GLOBAL}/plugin.json" ]'

if command -v agy >/dev/null 2>&1; then
  AGY_JSON=$(agy plugin validate "${TMP_GLOBAL}" --strict --json 2>/dev/null)
  assert_true "agy plugin validate --strict --json 0 findings (1 skill, 4 agents, 3 rules, 1 hook)" \
    'node -e "const d=JSON.parse(process.argv[1]); if (d.components.skills!==1 || d.components.agents!==4 || d.components.rules!==3 || d.components.hooks!==1 || (d.findings||[]).length!==0) process.exit(1);" "${AGY_JSON}"'
else
  info "agy not in PATH — skipped"
fi

# 5. Light mode
info "5. Light inherit mode (--light)"
TMP_LIGHT="${TMP_BASE}/light"
mkdir -p "${TMP_LIGHT}"
git -C "${TMP_LIGHT}" init -q
node "${CLI_INDEX}" init --local --light --dir="${TMP_LIGHT}" > /dev/null
assert_true "--light creates .agents/skills.json without copying .agents/skills/" '[ -f "${TMP_LIGHT}/.agents/skills.json" ] && [ ! -d "${TMP_LIGHT}/.agents/skills" ]'
assert_true "doctor passes in --light mode" 'node "${CLI_INDEX}" doctor --dir="${TMP_LIGHT}" | grep -q "PASS (6/6 PILLARS GREEN)"'

# 6. OpenCode V2.3 + models + opencode debug agents
info "6. OpenCode V2.3 + models + plugin drift"
TMP_OC="${TMP_BASE}/opencode"
mkdir -p "${TMP_OC}"
git -C "${TMP_OC}" init -q
node "${CLI_INDEX}" init --local --all --opencode --dir="${TMP_OC}" > /dev/null
node "${CLI_INDEX}" models --opencode=opencode-go/qwen3.8-flash --agy=gemini-4-hydrogen-xhigh --compaction=150000 --dir="${TMP_OC}" > /dev/null
assert_true "opencode.json V2.3 registers san-orchestrator + 4 workers (3 read-only)" \
  'python3 -c "
import json
c = json.load(open(\"${TMP_OC}/opencode.json\"))
assert c[\"default_agent\"] == \"san-orchestrator\"
agents = c[\"agents\"]
for w in (\"san-explorer\", \"san-architect\", \"san-builder\", \"san-auditor\"):
    assert w in agents and agents[w][\"mode\"] == \"subagent\" and agents[w][\"model\"] == \"opencode-go/qwen3.8-flash\"
for ro in (\"san-explorer\", \"san-architect\", \"san-auditor\"):
    assert any(p.get(\"action\")==\"edit\" and p.get(\"effect\")==\"deny\" for p in agents[ro][\"permissions\"])
"'
assert_true "doctor passes on OpenCode repo" 'node "${CLI_INDEX}" doctor --dir="${TMP_OC}" | grep -q "Active (opencode.json + plugin)"'
printf '\n// drift\n' >> "${TMP_OC}/.agents/opencode/san-harness-plugin.mjs"
set +e; DOC_OC=$(node "${CLI_INDEX}" doctor --dir="${TMP_OC}"); DOC_OC_RC=$?; set -e
assert_true "doctor flags plugin SHA-256 drift" '[ "${DOC_OC_RC}" -eq 1 ] && echo "${DOC_OC}" | grep -q "out of sync"'
node "${CLI_INDEX}" update --opencode --dir="${TMP_OC}" > /dev/null

OPENCODE_BIN="$(command -v opencode || ([ -x "${HOME}/.opencode/bin/opencode" ] && echo "${HOME}/.opencode/bin/opencode") || true)"
if [ -n "${OPENCODE_BIN}" ]; then
  OC_OUT=$(cd "${TMP_OC}" && "${OPENCODE_BIN}" --standalone debug agents 2>&1)
  assert_true "opencode --standalone debug agents discovers san-orchestrator + 4 workers" \
    'python3 -c "
import sys, json
raw = sys.argv[1]
data = json.loads(raw[raw.index(\"[\"):])
by_id = {a.get(\"id\"): a for a in data if isinstance(a, dict)}
assert \"san-orchestrator\" in by_id
for w in (\"san-explorer\", \"san-architect\", \"san-builder\", \"san-auditor\"):
    assert w in by_id, w
" "${OC_OUT}"'
else
  info "opencode not in PATH — skipped"
fi

# 7. Monorepo walk-up + TTY menu
info "7. Monorepo walk-up & TTY existing-install menu"
mkdir -p "${TMP_LOCAL}/packages/api/.agents/skills/other_skill"
touch "${TMP_LOCAL}/packages/api/.agents/skills/other_skill/SKILL.md"
assert_true "doctor walks up to monorepo root" '(cd "${TMP_LOCAL}/packages/api" && node "${CLI_INDEX}" doctor) | grep -q "PASS (6/6 PILLARS GREEN)"'

PTY_OUT=$(python3 -c '
import os, pty, select, subprocess, time
master, slave = pty.openpty()
env = os.environ.copy(); env["TERM"] = "xterm"
p = subprocess.Popen(["node", "'"${CLI_INDEX}"'"], cwd="'"${TMP_LOCAL}/packages/api"'", stdin=slave, stdout=slave, stderr=slave, env=env, close_fds=True)
os.close(slave)
buf = b""; sent = False; deadline = time.time() + 10
while time.time() < deadline:
    r, _, _ = select.select([master], [], [], 0.2)
    if master in r:
        try:
            chunk = os.read(master, 4096)
            if not chunk: break
            buf += chunk
            if not sent and b"Choice [1-6]" in buf:
                os.write(master, b"6\n"); sent = True
        except OSError: break
    elif p.poll() is not None: break
p.wait(timeout=5); os.close(master)
print(buf.decode("utf-8", errors="replace"))
')
assert_true "TTY menu recognizes existing install & offers upgrade" \
  'echo "${PTY_OUT}" | grep -q "already installed in this project" && echo "${PTY_OUT}" | grep -q "Upgrade to v"'

echo "======================================================================"
echo "  PHASE 6 SUMMARY: ${PASSED_TESTS} passed, ${FAILED_TESTS} failed"
echo "======================================================================"
[ "${FAILED_TESTS}" -eq 0 ]
