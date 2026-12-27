#!/usr/bin/env node

/**
 * ==============================================================================
 * SAN AI HARNESS v4.0 — UNIVERSAL CLI (Developer Flow Edition)
 * Author: Alexsan.pro
 * 1 Unified Skill (/san_ai · 7 Verbs) | 4 Workers (3 read-only) | 3 Hooks | 120k Compaction
 * ==============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

import {
  FRAMEWORK_ROOT,
  detectExistingInstallation,
  getAvailableSkills,
  getSkillDescription,
  resolveSkillList,
  installFramework,
  updateFramework,
  runDoctor,
  printDoctorReport,
  readModelsConfig,
  configureModels,
  colors
} from './installer.js';
import { formatWhatsNewTerminal } from './whats_new.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let frameworkVersion = '4.0.0';
try {
  const pkgPath = path.resolve(FRAMEWORK_ROOT, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    if (pkg.version) frameworkVersion = pkg.version;
  }
} catch {}

export function showBanner() {
  const bannerPath = path.resolve(FRAMEWORK_ROOT, 'logos', 'LOGO_ASCII.txt');
  if (fs.existsSync(bannerPath)) {
    const raw = fs.readFileSync(bannerPath, 'utf8');
    console.log(`${colors.brightCyan}${colors.bold}${raw}${colors.reset}\n`);
  } else {
    console.log(`${colors.brightCyan}${colors.bold}=== SAN AI HARNESS v${frameworkVersion} ===${colors.reset}\n`);
  }
}

export function showFlow() {
  showBanner();
  console.log(`${colors.bold}SAN AI HARNESS v${frameworkVersion} — UNIFIED /san_ai (7-VERB DEVELOPER FLOW)${colors.reset}`);
  console.log(`${colors.gray}Your orchestrator keeps any /model free · External skills (e.g. impeccable) work untouched.${colors.reset}\n`);
  console.log(`  ${colors.brightCyan}1. /san_ai init${colors.reset}      Bootstrap repo rules, detect tests & external skills, isolate .agents/ from Git.`);
  console.log(`  ${colors.brightCyan}2. /san_ai sync${colors.reset}      Refresh living context (stack, CI/CD, integrations, PRODUCT.md, opt-in read-only probes).`);
  console.log(`  ${colors.brightCyan}3. /san_ai plan${colors.reset}      Socratic framing, Pre-Mortem -> Prompt-Roadmap (.md) + Visual HTML/SVG Plan.`);
  console.log(`  ${colors.brightCyan}4. /san_ai build${colors.reset}     Direct Plan->Execute (small tasks) or parallel disjoint waves (swarm / san_swarm).`);
  console.log(`  ${colors.brightCyan}5. /san_ai verify${colors.reset}    Zero-token verify_gate.sh + read-only san-auditor (OWASP, real tests, DOM/PNG).`);
  console.log(`  ${colors.brightCyan}6. /san_ai ship${colors.reset}      Archive 100%-checked roadmap (SHA-256), update CHANGELOG.md, verify rollback.`);
  console.log(`  ${colors.brightCyan}7. /san_ai handover${colors.reset}  Fail-closed secret scan + compile docs/*.md & SVG diagrams into HANDOVER.html/.pdf.\n`);
  console.log(`${colors.bold}WORKERS (4 FOCUSED, 3 READ-ONLY):${colors.reset}`);
  console.log(`  • ${colors.bold}san-explorer${colors.reset}   [read-only]  Codebase recon (file:line), stack & options.`);
  console.log(`  • ${colors.bold}san-architect${colors.reset}  [read-only]  Pre-Mortem, Contract-First schemas, disjoint waves.`);
  console.log(`  • ${colors.bold}san-builder${colors.reset}    [write]      Modular code, ACID DB, real tests, external skills.`);
  console.log(`  • ${colors.bold}san-auditor${colors.reset}    [read-only]  Adversarial QA/security/DOM audit -> PASS | REWORK.\n`);
  console.log(`${colors.bold}DAILY COMMANDS:${colors.reset}`);
  console.log(`  ${colors.gray}# First-time install (Antigravity + OpenCode V2.3)${colors.reset}`);
  console.log(`  npx @alexsan-dev/san-ai-harness init --local --all --opencode`);
  console.log(`  ${colors.gray}# Safe upgrade from v3.x -> v${frameworkVersion} (preview first with --dry-run)${colors.reset}`);
  console.log(`  npx @alexsan-dev/san-ai-harness@latest update --dry-run`);
  console.log(`  npx @alexsan-dev/san-ai-harness@latest update --opencode`);
  console.log(`  ${colors.gray}# Health & SHA-256 integrity check${colors.reset}`);
  console.log(`  npx @alexsan-dev/san-ai-harness doctor\n`);
}

export function showHelp() {
  showBanner();
  const skillCount = getAvailableSkills().length || 1;
  const minorLabel = frameworkVersion.split('.').slice(0, 2).join('.') || '4.0';
  console.log(`${colors.bold}SAN AI HARNESS — UNIFIED /san_ai EDITION (ANTIGRAVITY + OPENCODE V2.3)${colors.reset}`);
  console.log(`${colors.gray}Alexsan.pro · 1 Unified Skill (/san_ai · 7 Verbs) · 4 Workers (3 read-only) · 3 Hooks · v${frameworkVersion}${colors.reset}`);
  console.log(`${colors.gray}Platforms: Linux & macOS (native Windows support coming soon — WSL2 recommended)${colors.reset}\n`);
  console.log(`${colors.bold}USAGE:${colors.reset}`);
  console.log(`  npx @alexsan-dev/san-ai-harness <command> [options]`);
  console.log(`  san-harness <command> [options]`);
  console.log(`  san-framework <command> [options]  ${colors.gray}(legacy alias)${colors.reset}\n`);
  console.log(`${colors.bold}COMMANDS:${colors.reset}`);
  console.log(`  ${colors.brightCyan}init${colors.reset}                     Install san_ai_harness v${minorLabel} (local 4-layer or global plugin)`);
  console.log(`  ${colors.brightCyan}update${colors.reset}                   Upgrade non-destructively (purges obsolete v2/v3 skills & agents)`);
  console.log(`  ${colors.brightCyan}flow${colors.reset}                     Print the 7-verb /san_ai workflow cheat sheet`);
  console.log(`  ${colors.brightCyan}models${colors.reset}                   Configure worker models & 120k compaction (.agents/models.json)`);
  console.log(`  ${colors.brightCyan}doctor${colors.reset}                   Verify all 6 health pillars & SHA-256 checksums`);
  console.log(`  ${colors.brightCyan}whats-new${colors.reset}                Show release highlights (What's New on san_ai_harness)`);
  console.log(`  ${colors.brightCyan}list${colors.reset}                     List the unified /san_ai skill & 7 verb playbooks`);
  console.log(`  ${colors.brightCyan}version, -v, --version${colors.reset}   Print installed version`);
  console.log(`  ${colors.brightCyan}help, -h, --help${colors.reset}         Show this help message\n`);
  console.log(`${colors.bold}GENERAL OPTIONS:${colors.reset}`);
  console.log(`  ${colors.cyan}--local${colors.reset}                  Install into local project (.agents/) [Default in non-TTY]`);
  console.log(`  ${colors.cyan}--global${colors.reset}                 Package as a global Antigravity plugin`);
  console.log(`  ${colors.cyan}--light${colors.reset}                  Light inherit mode (.agents/skills.json without copying skills)`);
  console.log(`  ${colors.cyan}--all${colors.reset}                    Install the unified /san_ai skill (${skillCount} skill, 7 verbs)`);
  console.log(`  ${colors.cyan}--skills=<list>${colors.reset}          Select skills (legacy v2/v3 names alias to san_ai)`);
  console.log(`  ${colors.cyan}--dry-run${colors.reset}                Preview changes without writing to disk`);
  console.log(`  ${colors.cyan}--force${colors.reset}                  Overwrite existing managed files`);
  console.log(`  ${colors.cyan}--opencode${colors.reset}               Generate/sync opencode.json V2.3 + Swarm Board plugin`);
  console.log(`  ${colors.cyan}--dir=<path>${colors.reset}             Target directory override\n`);
  console.log(`${colors.bold}OPTIONS FOR models:${colors.reset}`);
  console.log(`  ${colors.cyan}--opencode=<model>${colors.reset}       Set opencode.executor (e.g. <provider>/<worker-model>)`);
  console.log(`  ${colors.cyan}--agy=<model>${colors.reset}            Set agy.executor (e.g. <agy-worker-model>)`);
  console.log(`  ${colors.cyan}--compaction=<tokens>${colors.reset}    Set compaction.targetTokens (default: 120000)`);
  console.log(`  ${colors.cyan}--set=<model>${colors.reset}            Auto-detect target ('/' -> OpenCode, else Antigravity)`);
  console.log(`  ${colors.cyan}--interactive, -i${colors.reset}        Interactive prompt (TTY only)\n`);
  console.log(`${colors.bold}EXAMPLES:${colors.reset}`);
  console.log(`  san-harness init --local --all --opencode`);
  console.log(`  san-harness flow`);
  console.log(`  san-harness update --dry-run && san-harness update --opencode`);
  console.log(`  san-harness models --opencode=<provider>/<worker-model> --compaction=120000`);
  console.log(`  san-harness init --local --light && san-harness doctor\n`);
}

export function showList() {
  showBanner();
  const availableSkills = getAvailableSkills();
  console.log(`${colors.bold}SAN AI Harness Unified Skill (${availableSkills.length}):${colors.reset}\n`);
  for (const s of availableSkills) {
    const desc = getSkillDescription(s);
    console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}${s.padEnd(10)}${colors.reset} : ${desc || colors.gray + '(Skill)' + colors.reset}`);
  }
  console.log('');
  console.log(`${colors.bold}7 Verb Playbooks (/san_ai <verb>):${colors.reset}`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}init${colors.reset}      : Bootstrap repo rules, detect tests & external skills, isolate Git`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}sync${colors.reset}      : Living context refresh (local scan + opt-in read-only remote probes)`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}plan${colors.reset}      : Socratic framing, Pre-Mortem, Prompt-Roadmap (.md) + Visual HTML/SVG`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}build${colors.reset}     : Direct Plan->Execute or parallel disjoint swarm waves`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}verify${colors.reset}    : Fail-closed verify_gate.sh + read-only san-auditor + DOM/PNG`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}ship${colors.reset}      : Archive checked roadmap (SHA-256), CHANGELOG & rollback check`);
  console.log(`  ${colors.brightCyan}•${colors.reset} ${colors.bold}handover${colors.reset}  : Fail-closed secret scan + docs/*.md/SVG -> HANDOVER.html/.pdf`);
  console.log('');
  console.log(`${colors.gray}Install: san-harness init --all | Cheat sheet: san-harness flow${colors.reset}\n`);
}

async function runInteractivePrompt(availableSkills, initialTargetMode = null) {
  const rl = readline.createInterface({ input, output });
  try {
    const minorLabel = frameworkVersion.split('.').slice(0, 2).join('.') || '4.0';
    console.log(`${colors.brightCyan}${colors.bold}--- SAN AI Harness v${minorLabel} Setup Assistant ---${colors.reset}\n`);

    let targetMode = initialTargetMode;
    if (!targetMode) {
      console.log(`${colors.bold}1. Install target:${colors.reset}`);
      console.log(`   [1] Local project (.agents/ + AGENTS.md) ${colors.green}[Recommended]${colors.reset}`);
      console.log(`   [2] Global Antigravity plugin\n`);
      const targetAnswer = (await rl.question(`${colors.cyan}Choice [1-2] (default: 1): ${colors.reset}`)).trim();
      targetMode = targetAnswer === '2' ? 'global' : 'local';
    }

    let selectedSkills = availableSkills;
    if (availableSkills.length > 1) {
      console.log(`\n${colors.bold}2. Skill selection:${colors.reset}`);
      console.log(`   [1] All ${availableSkills.length} workflow skills ${colors.green}[Recommended]${colors.reset}`);
      console.log(`   [2] Custom selection\n`);

      const skillsAnswer = (await rl.question(`${colors.cyan}Choice [1-2] (default: 1): ${colors.reset}`)).trim();
      if (skillsAnswer === '2') {
        selectedSkills = [];
        console.log(`\n${colors.bold}Available skills:${colors.reset}`);
        availableSkills.forEach((s, idx) => {
          console.log(`   [${String(idx + 1).padStart(2, ' ')}] ${s}`);
        });
        console.log('');
        const manualAnswer = await rl.question(`${colors.cyan}Enter numbers or names separated by commas: ${colors.reset}`);
        const rawItems = manualAnswer.split(',').map((x) => x.trim()).filter(Boolean);
        for (const item of rawItems) {
          const num = parseInt(item, 10);
          if (!isNaN(num) && num >= 1 && num <= availableSkills.length) {
            selectedSkills.push(availableSkills[num - 1]);
          } else if (availableSkills.includes(item)) {
            selectedSkills.push(item);
          } else if (availableSkills.includes(`san_${item}`)) {
            selectedSkills.push(`san_${item}`);
          }
        }
        if (selectedSkills.length === 0) {
          console.log(`${colors.yellow}No valid selection recognized; installing all skills.${colors.reset}`);
          selectedSkills = availableSkills;
        }
      }
    } else {
      console.log(`\n${colors.gray}Installing unified skill: /san_ai (7 verbs: init, sync, plan, build, verify, ship, handover).${colors.reset}`);
    }

    return { targetMode, skills: selectedSkills };
  } finally {
    rl.close();
  }
}

function printModelsQuickExamples() {
  console.log(`${colors.bold}Quick examples:${colors.reset}`);
  console.log(`  ${colors.brightCyan}san-harness models --opencode=<provider>/<worker-model>${colors.reset}`);
  console.log(`  ${colors.brightCyan}san-harness models --agy=<agy-worker-model>${colors.reset}`);
  console.log(`  ${colors.brightCyan}san-harness models --compaction=120000${colors.reset}`);
  console.log(`  ${colors.brightCyan}san-harness models --set=<provider>/<worker-model>${colors.reset}\n`);
}

function validateModelFlag(flagName, value) {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !value.trim() || value.trim().startsWith('-')) {
    throw new Error(`Option --${flagName} requires a valid model name (e.g. --${flagName}=<provider>/<worker-model>).`);
  }
  return value.trim();
}

async function runModelsInteractivePrompt(currentConfig) {
  const rl = readline.createInterface({ input, output });
  try {
    console.log(`${colors.brightCyan}${colors.bold}--- san-harness models Assistant ---${colors.reset}\n`);
    console.log(`${colors.gray}Note: orchestrators inherit the active /model selected in AGY or OpenCode.${colors.reset}\n`);
    const ocExec = (await rl.question(`${colors.cyan}OpenCode executor [${currentConfig.opencode.executor}]: ${colors.reset}`)).trim();
    const agyExec = (await rl.question(`${colors.cyan}Antigravity executor [${currentConfig.agy.executor}]: ${colors.reset}`)).trim();
    const compRaw = (await rl.question(`${colors.cyan}Auto compaction threshold (tokens) [${currentConfig.compaction?.targetTokens ?? 120000}]: ${colors.reset}`)).trim();

    return {
      opencodeExecutor: ocExec || currentConfig.opencode.executor,
      agyExecutor: agyExec || currentConfig.agy.executor,
      compactionTargetTokens: compRaw ? Number(compRaw) : (currentConfig.compaction?.targetTokens ?? 120000)
    };
  } finally {
    rl.close();
  }
}

async function runExistingProjectMenu(existing, availableSkills) {
  const rl = readline.createInterface({ input, output });
  try {
    const modeLabel = existing.mode === 'light'
      ? 'Light mode (.agents/skills.json)'
      : `${existing.skillsCount}/${availableSkills.length} skills (.agents/skills/)`;
    console.log(`${colors.brightGreen}${colors.bold}✔ SAN AI Harness is already installed in this project${colors.reset}`);
    console.log(`  ${colors.bold}Root${colors.reset}         : ${existing.projectRoot}`);
    console.log(`  ${colors.bold}Architecture${colors.reset} : ${modeLabel}`);
    if (existing.hasModelsConfig) {
      const m = readModelsConfig(existing.projectRoot).config;
      console.log(`  ${colors.bold}Models${colors.reset}       : AGY=${m.agy.executor} | OpenCode=${m.opencode.executor}`);
    }
    console.log('');
    console.log(`${colors.bold}Choose action:${colors.reset}`);
    console.log(`   [1] Upgrade to v${frameworkVersion} (update) ${colors.green}[Recommended]${colors.reset}`);
    console.log(`   [2] Health check (doctor)`);
    console.log(`   [3] Configure worker models (models)`);
    console.log(`   [4] Reinstall / change options (init)`);
    console.log(`   [5] Show 7-verb /san_ai flow (flow)`);
    console.log(`   [6] Quit\n`);

    const choice = (await rl.question(`${colors.cyan}Choice [1-6] (default: 1): ${colors.reset}`)).trim();
    return choice || '1';
  } finally {
    rl.close();
  }
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const { values, positionals } = parseArgs({
    args: rawArgs,
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
      local: { type: 'boolean' },
      global: { type: 'boolean' },
      light: { type: 'boolean' },
      inherit: { type: 'boolean' },
      all: { type: 'boolean' },
      skills: { type: 'string' },
      'dry-run': { type: 'boolean' },
      force: { type: 'boolean' },
      dir: { type: 'string' },
      opencode: { type: 'boolean' }
    },
    allowPositionals: true,
    strict: false
  });

  const command = positionals[0] ? positionals[0].toLowerCase() : null;
  const isLightMode = Boolean(values.light || values.inherit);

  if (values.version || command === 'version' || command === '-v' || command === '--version') {
    console.log(`@alexsan-dev/san-ai-harness v${frameworkVersion}`);
    process.exit(0);
  }

  if (values.help || command === 'help' || command === '-h' || command === '--help') {
    showHelp();
    process.exit(0);
  }

  if (command === 'flow' || command === 'workflow') {
    showFlow();
    process.exit(0);
  }

  if (command === 'whats-new' || command === 'whatsnew') {
    const requestedVersion = positionals[1] || frameworkVersion;
    console.log(formatWhatsNewTerminal(requestedVersion));
    process.exit(0);
  }

  if (command === 'list') {
    showList();
    process.exit(0);
  }

  if (command === 'models') {
    const { values: mValues } = parseArgs({
      args: rawArgs,
      options: {
        help: { type: 'boolean', short: 'h' },
        opencode: { type: 'string' },
        agy: { type: 'string' },
        orchestrator: { type: 'string' },
        'agy-orchestrator': { type: 'string' },
        'opencode-orchestrator': { type: 'string' },
        compaction: { type: 'string' },
        set: { type: 'string' },
        dir: { type: 'string' },
        'dry-run': { type: 'boolean' },
        interactive: { type: 'boolean', short: 'i' }
      },
      allowPositionals: true,
      strict: false
    });

    if (mValues.help) {
      showHelp();
      process.exit(0);
    }

    const opencodeExecutor = validateModelFlag('opencode', mValues.opencode);
    const agyExecutor = validateModelFlag('agy', mValues.agy);
    const orchestrator = validateModelFlag('orchestrator', mValues.orchestrator);
    const agyOrchestrator = validateModelFlag('agy-orchestrator', mValues['agy-orchestrator']);
    const opencodeOrchestrator = validateModelFlag('opencode-orchestrator', mValues['opencode-orchestrator']);
    const compactionTargetTokens = mValues.compaction !== undefined ? Number(mValues.compaction) : undefined;
    const setModel = validateModelFlag('set', mValues.set);
    const targetDir = mValues.dir;
    const dryRun = Boolean(mValues['dry-run']);

    const hasMutationFlags = Boolean(
      opencodeExecutor ||
      agyExecutor ||
      orchestrator ||
      agyOrchestrator ||
      opencodeOrchestrator ||
      (Number.isFinite(compactionTargetTokens) && compactionTargetTokens >= 10000) ||
      setModel
    );

    if (!hasMutationFlags && mValues.interactive && process.stdin.isTTY) {
      const current = readModelsConfig(targetDir).config;
      const answers = await runModelsInteractivePrompt(current);
      configureModels({ targetDir, ...answers, dryRun });
      process.exit(0);
    }

    configureModels({
      targetDir,
      opencodeExecutor,
      agyExecutor,
      orchestrator,
      agyOrchestrator,
      opencodeOrchestrator,
      compactionTargetTokens,
      setModel,
      dryRun
    });

    if (!hasMutationFlags) {
      printModelsQuickExamples();
    }
    process.exit(0);
  }

  if (command === 'doctor') {
    showBanner();
    const report = runDoctor({ targetDir: values.dir });
    printDoctorReport(report);
    process.exit(report.allPassed ? 0 : 1);
  }

  if (command === 'update') {
    showBanner();
    const availableSkills = getAvailableSkills();
    const skillsToUpdate = values.skills
      ? resolveSkillList(values.skills, availableSkills)
      : availableSkills;

    await updateFramework({
      targetDir: values.dir,
      skills: skillsToUpdate,
      dryRun: Boolean(values['dry-run']),
      force: Boolean(values.force),
      opencode: Boolean(values.opencode),
      light: isLightMode
    });
    process.exit(0);
  }

  if (command === 'init' || (!command && process.stdin.isTTY)) {
    showBanner();
    const availableSkills = getAvailableSkills();

    let targetMode = values.global ? 'global' : (values.local ? 'local' : null);
    let skillsToInstall = null;

    if (values.all) {
      skillsToInstall = availableSkills;
    } else if (values.skills) {
      skillsToInstall = resolveSkillList(values.skills, availableSkills);
    }

    const isAutomated = Boolean(values.all || values.skills !== undefined || isLightMode || values.force);
    const isInteractive = Boolean(process.stdin.isTTY && !isAutomated);

    if (isInteractive && targetMode !== 'global') {
      const existing = detectExistingInstallation(values.dir);
      if (existing.installed) {
        if (!command) {
          const action = await runExistingProjectMenu(existing, availableSkills);
          if (action === '1') {
            await updateFramework({
              targetDir: existing.projectRoot,
              skills: availableSkills,
              dryRun: Boolean(values['dry-run']),
              force: Boolean(values.force),
              opencode: Boolean(values.opencode || existing.hasOpencodeConfig),
              light: existing.mode === 'light'
            });
            process.exit(0);
          } else if (action === '2') {
            const report = runDoctor({ targetDir: existing.projectRoot });
            printDoctorReport(report);
            process.exit(report.allPassed ? 0 : 1);
          } else if (action === '3') {
            const current = readModelsConfig(existing.projectRoot).config;
            const answers = await runModelsInteractivePrompt(current);
            configureModels({ targetDir: existing.projectRoot, ...answers, dryRun: Boolean(values['dry-run']) });
            process.exit(0);
          } else if (action === '5') {
            showFlow();
            process.exit(0);
          } else if (action === '6') {
            process.exit(0);
          }
        } else {
          const rl = readline.createInterface({ input, output });
          let confirmChoice = '1';
          try {
            console.log(`${colors.brightYellow}ℹ SAN AI Harness is already installed at: ${existing.projectRoot}${colors.reset}`);
            console.log(`   [1] Upgrade non-destructively (update) ${colors.green}[Recommended]${colors.reset}`);
            console.log(`   [2] Continue reinstall (init)`);
            console.log(`   [3] Cancel\n`);
            confirmChoice = (await rl.question(`${colors.cyan}Choice [1-3] (default: 1): ${colors.reset}`)).trim() || '1';
          } finally {
            rl.close();
          }
          if (confirmChoice === '1') {
            await updateFramework({
              targetDir: existing.projectRoot,
              skills: availableSkills,
              dryRun: Boolean(values['dry-run']),
              force: false,
              opencode: Boolean(values.opencode || existing.hasOpencodeConfig),
              light: existing.mode === 'light'
            });
            process.exit(0);
          } else if (confirmChoice === '3') {
            process.exit(0);
          }
        }
      }
    }

    if (isInteractive) {
      const answers = await runInteractivePrompt(availableSkills, targetMode);
      targetMode = answers.targetMode;
      skillsToInstall = answers.skills;
    } else {
      if (!targetMode) targetMode = 'local';
      if (!skillsToInstall) skillsToInstall = availableSkills;
    }

    await installFramework({
      targetMode,
      targetDir: values.dir,
      skills: skillsToInstall,
      dryRun: Boolean(values['dry-run']),
      force: Boolean(values.force),
      opencode: Boolean(values.opencode),
      light: isLightMode
    });
    process.exit(0);
  }

  if (!command) {
    showHelp();
    process.exit(0);
  }

  console.error(`${colors.red}[ERR_UNKNOWN_COMMAND] Unknown command: ${command}${colors.reset}`);
  console.error('  -> Fix: run "san-harness --help" to list available commands.');
  console.error('  -> Docs: https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-unknown-command');
  process.exit(1);
}

main().catch((err) => {
  console.error(`${colors.red}[ERR_FATAL] ${err.message}${colors.reset}`);
  console.error('  -> Fix: re-run with DEBUG=1 to print the stack trace, then open an issue.');
  console.error('  -> Docs: https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-fatal');
  if (process.env.DEBUG) {
    console.error(err.stack);
  }
  process.exit(1);
});
