#!/usr/bin/env node
import fs from 'node:fs';

let input = '';
try {
  input = fs.readFileSync(0, 'utf8');
} catch {
  input = '';
}

let data = {};
try {
  if (input && input.trim()) data = JSON.parse(input);
} catch {
  data = {};
}

const toolCall = data.toolCall || {};
const toolName = String(toolCall.name || '').trim();
const args = toolCall.args || {};

const GUARD_DOCS_URL =
  'https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-guard-denied';

function deny(reason) {
  console.log(JSON.stringify({ decision: 'deny', reason: `${reason} -> Docs: ${GUARD_DOCS_URL}` }, null, 2));
  process.exit(0);
}

const commandLine = (
  args.CommandLine || args.command_line ||
  args.command || args.cmd || ''
).toString();

const READ_ONLY_CMD_RE = /^\s*(?:grep|egrep|fgrep|rg|cat|head|tail|sed|awk|echo|printf|git\s+(?:grep|diff|log|show))\b/i;

// Rule 3: Anti-Testing Theater on run_command
if (toolName === 'run_command' || commandLine.trim()) {
  const segments = commandLine.split(/\s*(?:&&|\|\||;|\|)\s*/);
  for (const seg of segments) {
    if (!seg || READ_ONLY_CMD_RE.test(seg)) continue;

    if (/(?:^|\s)--pass-?with-?no-?tests(?:\s|=|$)/i.test(seg)) {
      deny('[SAN HARNESS GUARD] Anti-Testing Theater: --passWithNoTests is forbidden. A test suite must execute real tests.');
    }

    if (/(?:^|\s)git\s+(?:commit|push)\b[^\n]*--no-verify(?:\s|$)/i.test(seg)) {
      deny('[SAN HARNESS GUARD] Anti-Testing Theater: --no-verify is forbidden on git commit/push (bypasses quality hooks).');
    }
  }

  if (
    !READ_ONLY_CMD_RE.test(commandLine) &&
    /(?:^|[\s;&|])(?:(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b|npx\s+(?:jest|vitest|playwright|mocha)\b|jest\b|vitest\b|pytest\b|go\s+test\b|cargo\s+test\b|php\s+artisan\s+test\b|phpunit\b|pest\b|node\s+--test\b)[^\n;&]*\|\|\s*(?:true|:|exit\s+0)\b/i.test(commandLine)
  ) {
    deny('[SAN HARNESS GUARD] Anti-Testing Theater: masking test failures (|| true / || : / || exit 0) is forbidden.');
  }
}

const targetPath = (
  args.TargetFile || args.target_file ||
  args.TargetFilePath || args.target_file_path ||
  args.AbsolutePath || args.absolute_path ||
  args.FilePath || args.file_path ||
  args.Path || args.path || ''
).toString();
const normalizedPath = targetPath.replace(/\\/g, '/');

let textContent = '';
for (const key of ['Content', 'content', 'Replacement', 'replacement', 'CodeEdit', 'code_edit', 'Code', 'code', 'text', 'data']) {
  if (typeof args[key] === 'string') {
    textContent += (textContent ? '\n' : '') + args[key];
  }
}

// Rule 1: Block archiving a roadmap containing unchecked tasks (- [ ] or * [ ])
const isArchiveRoadmap = normalizedPath.includes('roadmaps/archives/') || normalizedPath.includes('/roadmaps/archives/');
const hasUncheckedTasks = /(?:^|\n)\s*[-*]\s*\[\s*\]/.test(textContent);

if (isArchiveRoadmap && hasUncheckedTasks) {
  deny('[SAN HARNESS GUARD] Cannot archive a roadmap containing unchecked tasks (- [ ] or * [ ]). Complete or remove each item before archiving.');
}

// Rule 2: Block Lorem ipsum placeholder copy in application source or design files
const isSourceOrDesign =
  /(?:src\/|app\/|components\/|design\/|resources\/)/i.test(normalizedPath) ||
  /\.(?:tsx?|jsx?|html|vue|svelte|php|py|go)(?:$|[?#])/i.test(normalizedPath);

const isTestOrFixture = /(?:^|\/)(?:tests?|specs?|__tests__|fixtures?)\/|(?:\.|\b)(?:test|spec)\.[a-z0-9]+$/i.test(normalizedPath);
const hasLorem = /(?:lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing|sed[\s_]+do[\s_]+eiusmod|tempor[\s_]+incididunt)/i.test(textContent);

if (isSourceOrDesign && !isTestOrFixture && hasLorem) {
  deny('[SAN HARNESS GUARD] Zero tolerance: Lorem ipsum / placeholder copy is blocked in source code and design mockups.');
}

// Rule 4: Anti-Testing Theater inside test files
const isCodeTestFile =
  /\.(?:test|spec)\.[jt]sx?$|(?:^|\/)test_[^/]+\.py$|_test\.(?:py|go)$|Test\.php$/i.test(normalizedPath) ||
  (/(?:^|\/)(?:__tests__|tests|specs)\//.test(normalizedPath) && /\.(?:[jt]sx?|py|php|go)$/i.test(normalizedPath));

if (isCodeTestFile && textContent) {
  const hasTautologicalAssert =
    /\bexpect\(\s*(true|false|null|undefined|\d+|['"][^'"]*['"])\s*\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\(\s*\1\s*\)/.test(textContent) ||
    /\bassert\s*\.\s*(?:strictEqual|deepStrictEqual|equal|deepEqual)\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/.test(textContent) ||
    /(?:^|\n)[ \t]*assert[ \t]+True[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(textContent) ||
    /\bassertTrue\(\s*true\s*\)|\bassertFalse\(\s*false\s*\)|\bassertEquals\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/i.test(textContent);

  if (hasTautologicalAssert) {
    deny('[SAN HARNESS GUARD] Anti-Testing Theater: tautological assertion detected (asserts a constant instead of real behavior).');
  }

  const hasSilentSkip =
    /(?:^|\n)[ \t]*(?:it|test|describe)\s*\.\s*skip\s*\(|(?:^|\n)[ \t]*(?:xit|xtest|xdescribe)\s*\(/.test(textContent) ||
    /(?:^|\n)[ \t]*@pytest\.mark\.skip(?:\(\s*\))?[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(textContent);

  if (hasSilentSkip) {
    deny('[SAN HARNESS GUARD] Anti-Testing Theater: silent test skipping (.skip / xit / xdescribe / @pytest.mark.skip without reason) is forbidden.');
  }
}

// Rule 5: Hardcoded live secret / credential leak guard on non-test, non-example writes
const isExampleFile =
  /(?:\.example|\.sample|\.template|\.dist)$/i.test(normalizedPath) ||
  /\.md$/i.test(normalizedPath);

if (textContent && normalizedPath && !isTestOrFixture && !isExampleFile) {
  const hasLiveSecret =
    /\b(?:sk_live_[A-Za-z0-9]{16,}|whsec_[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/.test(textContent) ||
    /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/.test(textContent) ||
    /\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis):\/\/[^:\s/'"`]+:(?!change[-_]?me|your[-_]?|example|placeholder|password|secret|\$\{|<\w+>)[^\s@'"`]{6,}@(?!localhost\b|127\.0\.0\.1\b|example\.|db\.example)[A-Za-z0-9._-]+/i.test(textContent);

  if (hasLiveSecret) {
    deny('[SAN HARNESS GUARD] Secret Leak Guard: hardcoded live API key, private key, or real database credential blocked before disk write. Use environment variables instead.');
  }
}

console.log(JSON.stringify({
  decision: 'ask',
  reason: '[SAN HARNESS GUARD] Compliant operation forwarded for user confirmation.'
}, null, 2));
process.exit(0);
