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

function deny(reason) {
  console.log(JSON.stringify({ decision: 'deny', reason }, null, 2));
  process.exit(0);
}

const commandLine = (
  args.CommandLine || args.command_line ||
  args.command || args.cmd || ''
).toString();

const READ_ONLY_CMD_RE = /^\s*(?:grep|egrep|fgrep|rg|cat|head|tail|sed|awk|echo|printf|git\s+(?:grep|diff|log|show))\b/i;

// Garde 3 : Anti-Testing Theater sur run_command
if (toolName === 'run_command' || commandLine.trim()) {
  const segments = commandLine.split(/\s*(?:&&|\|\||;|\|)\s*/);
  for (const seg of segments) {
    if (!seg || READ_ONLY_CMD_RE.test(seg)) continue;

    if (/(?:^|\s)--pass-?with-?no-?tests(?:\s|=|$)/i.test(seg)) {
      deny('[SAN HARNESS GUARD] Anti-Testing Theater : flag --passWithNoTests interdit. Une suite de tests doit exécuter de vrais tests.');
    }

    if (/(?:^|\s)git\s+(?:commit|push)\b[^\n]*--no-verify(?:\s|$)/i.test(seg)) {
      deny('[SAN HARNESS GUARD] Anti-Testing Theater : --no-verify interdit sur git commit/push (contournement des hooks qualité).');
    }
  }

  if (
    !READ_ONLY_CMD_RE.test(commandLine) &&
    /(?:^|[\s;&|])(?:(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b|npx\s+(?:jest|vitest|playwright|mocha)\b|jest\b|vitest\b|pytest\b|go\s+test\b|cargo\s+test\b|php\s+artisan\s+test\b|phpunit\b|pest\b|node\s+--test\b)[^\n;&]*\|\|\s*(?:true|:|exit\s+0)\b/i.test(commandLine)
  ) {
    deny('[SAN HARNESS GUARD] Anti-Testing Theater : masquage d\'échec de tests (|| true / || : / || exit 0) interdit.');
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

// Garde 1 : Bloquer l'archivage d'une roadmap contenant des tâches non cochées (- [ ] ou * [ ])
const isArchiveRoadmap = normalizedPath.includes('roadmaps/archives/') || normalizedPath.includes('/roadmaps/archives/');
const hasUncheckedTasks = /(?:^|\n)\s*[-*]\s*\[\s*\]/.test(textContent);

if (isArchiveRoadmap && hasUncheckedTasks) {
  deny("[SAN HARNESS GUARD] Interdiction absolue d'archiver une roadmap contenant encore des tâches non cochées (- [ ] ou * [ ]). Terminez ou annulez explicitement chaque tâche avant archivage.");
}

// Garde 2 : Bloquer l'injection de lorem ipsum dans le code source ou les maquettes design
const isSourceOrDesign =
  /(?:src\/|app\/|components\/|design\/|resources\/)/i.test(normalizedPath) ||
  /\.(?:tsx?|jsx?|html|vue|svelte|php|py|go)(?:$|[?#])/i.test(normalizedPath);

const isTestOrFixture = /(?:^|\/)(?:tests?|specs?|__tests__|fixtures?)\/|(?:\.|\b)(?:test|spec)\.[a-z0-9]+$/i.test(normalizedPath);
const hasLorem = /(?:lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing|sed[\s_]+do[\s_]+eiusmod|tempor[\s_]+incididunt)/i.test(textContent);

if (isSourceOrDesign && !isTestOrFixture && hasLorem) {
  deny('[SAN HARNESS GUARD] Tolérance zéro : injection de Lorem Ipsum / faux texte interdite dans le code applicatif et les maquettes design.');
}

// Garde 4 : Anti-Testing Theater dans les fichiers de tests de code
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
    deny('[SAN HARNESS GUARD] Anti-Testing Theater : assertion tautologique détectée (teste une constante au lieu du comportement réel).');
  }

  const hasSilentSkip =
    /(?:^|\n)[ \t]*(?:it|test|describe)\s*\.\s*skip\s*\(|(?:^|\n)[ \t]*(?:xit|xtest|xdescribe)\s*\(/.test(textContent) ||
    /(?:^|\n)[ \t]*@pytest\.mark\.skip(?:\(\s*\))?[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(textContent);

  if (hasSilentSkip) {
    deny('[SAN HARNESS GUARD] Anti-Testing Theater : désactivation silencieuse de tests (.skip / xit / xdescribe / @pytest.mark.skip sans raison) interdite.');
  }
}

console.log(JSON.stringify({
  decision: 'ask',
  reason: '[SAN HARNESS GUARD] Opération conforme soumise à confirmation utilisateur.'
}, null, 2));
process.exit(0);
