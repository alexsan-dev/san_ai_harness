import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { LATEST_WHATS_NEW_VERSION, WHATS_NEW, formatWhatsNewTerminal } from './whats_new.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const FRAMEWORK_ROOT = path.resolve(__dirname, '../..');
export const SKILLS_SRC_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'skills');
export const AGENTS_SRC_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'agents');
export const HOOKS_SRC_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'hooks');
export const OPENCODE_SRC_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'opencode');
export const PLUGIN_SRC_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'plugin');
export const TEMPLATES_DIR = path.resolve(FRAMEWORK_ROOT, 'src', 'skills', 'san_ai', 'templates');
export const RULES_TEMPLATES_DIR = path.resolve(TEMPLATES_DIR, 'rules');

export const CANONICAL_VERBS = [
  'init',
  'sync',
  'plan',
  'build',
  'verify',
  'ship',
  'handover'
];

export const CANONICAL_RULES = [
  { template: 'PROJECT_TEMPLATE.md', target: 'PROJECT.md' },
  { template: 'PRODUCT_TEMPLATE.md', target: 'PRODUCT.md' },
  { template: 'API_TEMPLATE.md', target: 'API.md' }
];

export const CANONICAL_AGENTS = [
  'san-explorer.md',
  'san-architect.md',
  'san-builder.md',
  'san-auditor.md'
];

export const OBSOLETE_SKILLS = [
  'san_cartographer',
  'san_transcriber',
  'san_brainstorming',
  'san_planner',
  'san_executer',
  'san_subagent_manager',
  'san_designer',
  'san_design_tokens',
  'san_exporter',
  'san_ux_ui_expert',
  'san_backend_expert',
  'san_qa_security_expert',
  'san_devops_expert',
  'san_store_legal_expert',
  'san_searcher',
  'san_copywriter',
  'san_growth_expert',
  'san_doc_keeper',
  'san_init',
  'san_plan',
  'san_build',
  'san_verify',
  'san_ship'
];

export const OBSOLETE_AGENTS = [
  'san-researcher.md',
  'san-designer-worker.md',
  'san-coder-back.md',
  'san-coder-front.md',
  'san-qa-auditor.md',
  'san-ops-devops.md',
  'san-growth-legal.md'
];

export const LEGACY_SKILL_ALIASES = {
  san_cartographer: 'san_ai',
  san_transcriber: 'san_ai',
  san_brainstorming: 'san_ai',
  san_planner: 'san_ai',
  san_executer: 'san_ai',
  san_subagent_manager: 'san_ai',
  san_qa_security_expert: 'san_ai',
  san_backend_expert: 'san_ai',
  san_ux_ui_expert: 'san_ai',
  san_designer: 'san_ai',
  san_design_tokens: 'san_ai',
  san_exporter: 'san_ai',
  san_devops_expert: 'san_ai',
  san_doc_keeper: 'san_ai',
  san_searcher: 'san_ai',
  san_copywriter: 'san_ai',
  san_growth_expert: 'san_ai',
  san_store_legal_expert: 'san_ai',
  san_init: 'san_ai',
  san_plan: 'san_ai',
  san_build: 'san_ai',
  san_verify: 'san_ai',
  san_ship: 'san_ai'
};

export const CANONICAL_HOOK_SCRIPTS = [
  'session_start.mjs',
  'pre_invocation.mjs',
  'pre_tool_guard.mjs'
];

export const DEFAULT_MODELS_CONFIG = {
  version: getFrameworkVersion(),
  profile: 'unified-executor',
  compaction: {
    targetTokens: 120000
  },
  agy: {
    orchestrator: 'inherit-user-model',
    executor: 'gemini-4-hydrogen-xhigh'
  },
  opencode: {
    orchestrator: 'inherit-user-model',
    executor: 'opencode-go/qwen3.8-flash'
  }
};

const READONLY_OPENCODE_AGENTS = new Set([
  'san-explorer',
  'san-architect',
  'san-auditor'
]);

export function getFrameworkVersion() {
  try {
    const pkgPath = path.resolve(FRAMEWORK_ROOT, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      if (pkg.version) return pkg.version;
    }
  } catch {}
  return '4.0.0';
}

function normalizeTargetOptions(targetDirOrOptions, maybeOptions = {}) {
  if (typeof targetDirOrOptions === 'string') {
    return { ...(maybeOptions || {}), targetDir: targetDirOrOptions };
  }
  return targetDirOrOptions || {};
}

function hasSanSkill(skillsDir) {
  try {
    if (!fs.existsSync(skillsDir)) return false;
    return fs.readdirSync(skillsDir).some((name) => name.startsWith('san_'));
  } catch {
    return false;
  }
}

/**
 * Vérifie si un dossier contient une installation san-framework (et pas seulement
 * un dossier .agents/ créé par un outil tiers comme Laravel Boost ou skills.sh).
 */
export function isSanInstallationDir(dir) {
  const agentsDir = path.join(dir, '.agents');
  if (!fs.existsSync(agentsDir)) return false;
  return (
    fs.existsSync(path.join(agentsDir, 'skills.json')) ||
    fs.existsSync(path.join(agentsDir, 'hooks.json')) ||
    fs.existsSync(path.join(agentsDir, 'models.json')) ||
    fs.existsSync(path.join(agentsDir, 'opencode')) ||
    fs.existsSync(path.join(agentsDir, 'rules')) ||
    fs.existsSync(path.join(agentsDir, 'agents')) ||
    hasSanSkill(path.join(agentsDir, 'skills'))
  );
}

/**
 * Résout la racine du projet :
 * 1. Si explicitDir est fourni (--dir), le résout directement.
 * 2. Sinon, si walkUp=true, remonte depuis process.cwd() jusqu'à trouver `.agents/` san-framework
 *    (en s'arrêtant à la racine Git ou avant $HOME / /).
 * 3. À défaut, retourne la racine Git (si dans un dépôt Git) ou process.cwd().
 */
export function resolveProjectRoot(explicitDir = null, { walkUp = true } = {}) {
  if (explicitDir && typeof explicitDir === 'string' && explicitDir.trim()) {
    return path.resolve(explicitDir.trim());
  }

  const startDir = path.resolve(process.cwd());
  const homeDir = path.resolve(os.homedir());

  let gitRoot = null;
  try {
    const top = execSync('git rev-parse --show-toplevel', {
      cwd: startDir,
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
      timeout: 2000
    }).trim();
    if (top) gitRoot = path.resolve(top);
  } catch {}

  if (walkUp) {
    let current = startDir;
    while (true) {
      if (current !== homeDir && isSanInstallationDir(current)) {
        return current;
      }
      if (gitRoot && current === gitRoot) {
        break;
      }
      const parent = path.dirname(current);
      if (parent === current || current === homeDir) {
        break;
      }
      current = parent;
    }
  }

  return gitRoot || startDir;
}

/**
 * Détecte si le framework est déjà installé dans le projet (ou un ancêtre du même repo).
 */
export function detectExistingInstallation(explicitDir = null, { walkUp = true } = {}) {
  const projectRoot = resolveProjectRoot(explicitDir, { walkUp });
  const agentsDir = path.join(projectRoot, '.agents');
  const skillsJsonPath = path.join(agentsDir, 'skills.json');
  const skillsDir = path.join(agentsDir, 'skills');

  const hasSkillsJson = fs.existsSync(skillsJsonPath);
  const hasSkillsDir = fs.existsSync(skillsDir);
  const installed = isSanInstallationDir(projectRoot);

  let skillsCount = 0;
  if (hasSkillsDir) {
    try {
      skillsCount = fs.readdirSync(skillsDir, { withFileTypes: true })
        .filter(d => d.isDirectory() && d.name.startsWith('san_')).length;
    } catch {}
  }

  return {
    installed,
    projectRoot,
    agentsDir,
    mode: hasSkillsJson && !hasSkillsDir ? 'light' : 'standard',
    skillsCount,
    hasModelsConfig: fs.existsSync(path.join(agentsDir, 'models.json')),
    hasOpencodeConfig: fs.existsSync(path.join(projectRoot, 'opencode.json'))
  };
}

export const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  brightCyan: '\x1b[96m',
  green: '\x1b[32m',
  brightGreen: '\x1b[92m',
  yellow: '\x1b[33m',
  brightYellow: '\x1b[93m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  gray: '\x1b[90m'
};

/**
 * Récupère la liste de tous les modules disponibles dans src/skills/
 */
export function getAvailableSkills(frameworkRoot = FRAMEWORK_ROOT) {
  const srcDir = path.join(frameworkRoot, 'src', 'skills');
  if (!fs.existsSync(srcDir)) return [];
  return fs.readdirSync(srcDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory() && dirent.name.startsWith('san_'))
    .map(dirent => dirent.name)
    .sort();
}

/**
 * Extrait la description d'un skill depuis son fichier SKILL.md
 */
export function getSkillDescription(skillName, frameworkRoot = FRAMEWORK_ROOT) {
  const skillFile = path.join(frameworkRoot, 'src', 'skills', skillName, 'SKILL.md');
  if (fs.existsSync(skillFile)) {
    try {
      const content = fs.readFileSync(skillFile, 'utf8');
      const match = content.match(/description:\s*([^\n\r]+)/);
      if (match) return match[1].trim();
    } catch {}
  }
  return '';
}

/**
 * Résout une liste de skills utilisateur (gère le préfixe 'san_' optionnel)
 */
export function resolveSkillList(skillsInput, availableSkills = getAvailableSkills()) {
  if (!skillsInput || skillsInput.length === 0) return availableSkills;
  const list = Array.isArray(skillsInput)
    ? skillsInput
    : String(skillsInput).split(',');
  const resolved = [];
  for (const raw of list) {
    const s = raw.trim();
    if (!s) continue;
    const prefixed = s.startsWith('san_') ? s : `san_${s}`;
    if (availableSkills.includes(s)) {
      resolved.push(s);
    } else if (availableSkills.includes(prefixed)) {
      resolved.push(prefixed);
    } else if (LEGACY_SKILL_ALIASES[prefixed] && availableSkills.includes(LEGACY_SKILL_ALIASES[prefixed])) {
      console.log(`${colors.gray}[alias] Legacy skill "${s}" mapped to "${LEGACY_SKILL_ALIASES[prefixed]}".${colors.reset}`);
      resolved.push(LEGACY_SKILL_ALIASES[prefixed]);
    } else {
      console.warn(`${colors.yellow}[!] Warning: Skill "${s}" not found in catalog.${colors.reset}`);
    }
  }
  return [...new Set(resolved)];
}

/**
 * Extrait le frontmatter YAML complet (délimité par --- et ---) d'un texte Markdown
 */
export function extractFrontmatter(content) {
  if (!content || typeof content !== 'string') return null;
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  return match ? match[0] : null;
}

/**
 * Détecte si un contenu Markdown possède un frontmatter YAML officiel Antigravity valide avec un trigger:
 */
export function hasTriggerFrontmatter(content) {
  if (!content || typeof content !== 'string') return false;
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return false;
  return /^\s*trigger\s*:/m.test(match[1]);
}

/**
 * Exécute l'hygiène Git souveraine et l'isolation hermétique réversible.
 * Remplace tout rm -rf par un déplacement réversible dans .agents/backups/legacy-ai-configs/<timestamp>/
 * Préserve scrupuleusement <root>/AGENTS.md.
 */
export function executeGitHygiene(projectDir, { dryRun = false, preserveOpencode = false } = {}) {
  const report = {
    isGit: false,
    gitRoot: null,
    purgedFiles: [],
    purgedDirs: [],
    backupDir: null,
    untrackedCount: 0,
    gitignoreUpdated: false,
    excludeUpdated: false
  };

  try {
    const isInside = execSync('git rev-parse --is-inside-work-tree', {
      cwd: projectDir,
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8'
    }).trim();
    if (isInside === 'true') {
      report.isGit = true;
      report.gitRoot = execSync('git rev-parse --show-toplevel', {
        cwd: projectDir,
        encoding: 'utf8'
      }).trim();
    }
  } catch {
    report.isGit = false;
  }

  const OBSOLETE_FILES = [
    'CLAUDE.md',
    '.cursorrules',
    '.windsurfrules',
    '.poolside',
    '.github/copilot-instructions.md',
    ...(preserveOpencode ? [] : ['.opencode'])
  ];

  const OBSOLETE_DIRS = [
    '.claude',
    '.cursor',
    '.windsurf',
    '.copilot'
  ];

  const rootTarget = report.isGit && report.gitRoot ? report.gitRoot : projectDir;
  const searchRoots = report.isGit && report.gitRoot
    ? [report.gitRoot, ...(projectDir !== report.gitRoot ? [projectDir] : [])]
    : [projectDir];

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const timestamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const backupBaseDir = path.join(rootTarget, '.agents', 'backups', 'legacy-ai-configs', timestamp);

  let hasBackedUp = false;

  for (const root of searchRoots) {
    for (const file of OBSOLETE_FILES) {
      if (file === 'AGENTS.md') continue; // Sanctuaire absolu
      const filePath = path.join(root, file);
      if (fs.existsSync(filePath)) {
        if (!dryRun) {
          try {
            const destPath = path.join(backupBaseDir, file);
            fs.mkdirSync(path.dirname(destPath), { recursive: true });
            fs.renameSync(filePath, destPath);
            hasBackedUp = true;
          } catch {
            try {
              const destPath = path.join(backupBaseDir, file);
              fs.mkdirSync(path.dirname(destPath), { recursive: true });
              fs.copyFileSync(filePath, destPath);
              fs.rmSync(filePath, { force: true });
              hasBackedUp = true;
            } catch {}
          }
        }
        report.purgedFiles.push(file);
      }
    }

    for (const dir of OBSOLETE_DIRS) {
      const dirPath = path.join(root, dir);
      if (fs.existsSync(dirPath)) {
        if (!dryRun) {
          try {
            const destDir = path.join(backupBaseDir, dir);
            fs.mkdirSync(path.dirname(destDir), { recursive: true });
            fs.cpSync(dirPath, destDir, { recursive: true });
            fs.rmSync(dirPath, { recursive: true, force: true });
            hasBackedUp = true;
          } catch {}
        }
        report.purgedDirs.push(dir);
      }
    }
  }

  if (hasBackedUp) {
    report.backupDir = backupBaseDir;
  }

  report.purgedFiles = [...new Set(report.purgedFiles)];
  report.purgedDirs = [...new Set(report.purgedDirs)];

  const GITIGNORE_MARKER = '# --- ANTIGRAVITY AI ISOLATION (san_*) ---';
  const GITIGNORE_BLOCK = `\n# --- ANTIGRAVITY AI ISOLATION (san_*) ---
# Espace souverain local Antigravity (Zéro fuite Git)
/.agents/
/GEMINI.md

# Résidus tiers archivés
/.claude/
/CLAUDE.md
/.opencode/
/.poolside/
/.cursor/
/.cursorrules/
/.windsurf/
/.windsurfrules/
/.copilot/
# ----------------------------------------\n`;

  // 1. .gitignore (Toujours créé ou mis à jour à la racine de projectDir, même hors dépôt Git initialisé)
  const gitignorePath = path.join(projectDir, '.gitignore');
  let gitignoreContent = '';
  if (fs.existsSync(gitignorePath)) {
    gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
  }
  if (!gitignoreContent.includes(GITIGNORE_MARKER)) {
    if (!dryRun) {
      fs.appendFileSync(gitignorePath, GITIGNORE_BLOCK, 'utf8');
    }
    report.gitignoreUpdated = true;
  }

  // Si le dépôt Git a sa racine au-dessus de projectDir, isoler également le .gitignore racine
  if (report.isGit && report.gitRoot && report.gitRoot !== projectDir) {
    const rootGitignore = path.join(report.gitRoot, '.gitignore');
    let rootContent = fs.existsSync(rootGitignore) ? fs.readFileSync(rootGitignore, 'utf8') : '';
    if (!rootContent.includes(GITIGNORE_MARKER)) {
      if (!dryRun) {
        fs.appendFileSync(rootGitignore, GITIGNORE_BLOCK, 'utf8');
      }
      report.gitignoreUpdated = true;
    }
  }

  if (report.isGit && report.gitRoot) {
    // AGENTS.md en est formellement exclu afin de rester committable
    const AI_CACHE_TARGETS = [
      '.agents',
      '.agents/',
      'GEMINI.md',
      '.claude',
      '.claude/',
      'CLAUDE.md',
      '.cursor',
      '.cursorrules',
      '.windsurf',
      '.windsurfrules',
      '.copilot',
      '.github/copilot-instructions.md',
      '.poolside',
      ...(preserveOpencode ? [] : ['.opencode'])
    ];

    if (!dryRun) {
      try {
        execSync(`git rm -r --cached --ignore-unmatch ${AI_CACHE_TARGETS.join(' ')}`, {
          cwd: report.gitRoot,
          stdio: 'ignore'
        });
      } catch {}
    }

    // 2. .git/info/exclude
    let excludePath;
    try {
      const p = execSync('git rev-parse --git-path info/exclude', {
        cwd: report.gitRoot,
        encoding: 'utf8'
      }).trim();
      excludePath = path.isAbsolute(p) ? p : path.join(report.gitRoot, p);
    } catch {
      excludePath = path.join(report.gitRoot, '.git', 'info', 'exclude');
    }

    let excludeContent = '';
    if (fs.existsSync(excludePath)) {
      excludeContent = fs.readFileSync(excludePath, 'utf8');
    }
    if (!excludeContent.includes(GITIGNORE_MARKER)) {
      if (!dryRun) {
        try {
          fs.mkdirSync(path.dirname(excludePath), { recursive: true });
          fs.appendFileSync(excludePath, GITIGNORE_BLOCK, 'utf8');
          report.excludeUpdated = true;
        } catch {}
      }
    }
  }

  return report;
}

/**
 * Marqueur interne inséré dans les fichiers de contexte générés.
 */
const CONTEXT_MARKER = '<!-- san_* context (generated) -->';

/**
 * Génère le fichier de constitution souveraine `AGENTS.md` à la racine du projet.
 * Smart Merge : un AGENTS.md existant sans marqueur (rédigé par l'utilisateur)
 * n'est jamais écrasé, sauf en cas de `--force`.
 */
export function generateAgentsContext(projectRoot, { skills = [], dryRun = false, force = false } = {}) {
  const dest = path.join(projectRoot, 'AGENTS.md');
  const templatePath = path.join(TEMPLATES_DIR, 'AGENTS_INDEX_TEMPLATE.md');

  if (fs.existsSync(dest) && !force) {
    const existing = fs.readFileSync(dest, 'utf8');
    if (!existing.includes(CONTEXT_MARKER) && !existing.includes('<!-- san_* opencode context (generated) -->')) {
      return { file: 'AGENTS.md', status: 'preserved' };
    }
  }

  let content = '';
  if (fs.existsSync(templatePath)) {
    content = fs.readFileSync(templatePath, 'utf8');
  } else {
    content = `${CONTEXT_MARKER}\n# Contexte et Constitution — Framework Antigravity (san_*)\n`;
  }

  const SHORT_DESCRIPTIONS = {
    san_ai: 'Unified 7-verb developer flow (init, sync, plan, build, verify, ship, handover) — visual HTML/SVG plans, living context sync, fail-closed gates & handover PDF.'
  };

  const skillLines = (skills.length ? skills : getAvailableSkills())
    .map((s) => `* **${s}** — ${SHORT_DESCRIPTIONS[s] || getSkillDescription(s) || 'SAN AI Harness workflow skill.'}`)
    .join('\n');
  content = content.replace('{{SKILLS_LIST}}', skillLines || '* (none)');

  if (!dryRun) {
    fs.writeFileSync(dest, content, 'utf8');
  }

  return { file: 'AGENTS.md', status: 'created' };
}

function normalizeModelsConfig(raw = {}) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const agySrc = src.agy && typeof src.agy === 'object' && !Array.isArray(src.agy) ? src.agy : {};
  const ocSrc = src.opencode && typeof src.opencode === 'object' && !Array.isArray(src.opencode) ? src.opencode : {};
  const compSrc = src.compaction && typeof src.compaction === 'object' && !Array.isArray(src.compaction) ? src.compaction : {};
  const parsedTarget = Number(compSrc.targetTokens);
  const targetTokens =
    Number.isFinite(parsedTarget) && parsedTarget >= 10000
      ? Math.floor(parsedTarget)
      : DEFAULT_MODELS_CONFIG.compaction.targetTokens;

  return {
    ...src,
    version: typeof src.version === 'string' && src.version.trim() ? src.version.trim() : DEFAULT_MODELS_CONFIG.version,
    profile: typeof src.profile === 'string' && src.profile.trim() ? src.profile.trim() : DEFAULT_MODELS_CONFIG.profile,
    compaction: {
      ...compSrc,
      targetTokens
    },
    agy: {
      ...agySrc,
      orchestrator: 'inherit-user-model',
      executor:
        typeof agySrc.executor === 'string' && agySrc.executor.trim()
          ? agySrc.executor.trim()
          : DEFAULT_MODELS_CONFIG.agy.executor
    },
    opencode: {
      ...ocSrc,
      orchestrator: 'inherit-user-model',
      executor:
        typeof ocSrc.executor === 'string' && ocSrc.executor.trim()
          ? ocSrc.executor.trim()
          : DEFAULT_MODELS_CONFIG.opencode.executor
    }
  };
}

/**
 * Lit .agents/models.json ou retourne la configuration par défaut normalisée.
 */
export function readModelsConfig(projectRoot = process.cwd()) {
  const resolvedRoot = path.resolve(projectRoot || process.cwd());
  const modelsPath = path.join(resolvedRoot, '.agents', 'models.json');
  let exists = false;
  let invalidJson = false;
  let raw = {};

  if (fs.existsSync(modelsPath)) {
    exists = true;
    try {
      const parsed = JSON.parse(fs.readFileSync(modelsPath, 'utf8'));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        raw = parsed;
      } else {
        invalidJson = true;
      }
    } catch {
      invalidJson = true;
    }
  }

  return {
    exists,
    invalidJson,
    path: modelsPath,
    config: normalizeModelsConfig(raw)
  };
}

/**
 * Crée .agents/models.json s'il n'existe pas ou met à jour sa clé version en préservant les choix utilisateur.
 */
export function ensureModelsConfig(projectRoot, { dryRun = false } = {}) {
  const resolvedRoot = path.resolve(projectRoot || process.cwd());
  const targetVersion = getFrameworkVersion();
  const state = readModelsConfig(resolvedRoot);
  const nextConfig = normalizeModelsConfig({ ...state.config, version: targetVersion });

  if (!state.exists) {
    if (!dryRun) {
      fs.mkdirSync(path.dirname(state.path), { recursive: true });
      fs.writeFileSync(state.path, JSON.stringify(nextConfig, null, 2) + '\n', 'utf8');
    }
    return {
      file: '.agents/models.json',
      path: state.path,
      status: dryRun ? 'dry-run' : 'created',
      config: nextConfig
    };
  }

  const changed =
    state.invalidJson ||
    JSON.stringify(state.config) !== JSON.stringify(nextConfig) ||
    state.config.version !== targetVersion;

  if (changed && !dryRun) {
    fs.mkdirSync(path.dirname(state.path), { recursive: true });
    fs.writeFileSync(state.path, JSON.stringify(nextConfig, null, 2) + '\n', 'utf8');
  }

  return {
    file: '.agents/models.json',
    path: state.path,
    status: changed ? (dryRun ? 'dry-run' : 'updated') : 'preserved',
    config: nextConfig
  };
}

function unquoteYamlValue(rawValue) {
  const trimmed = String(rawValue || '').trim();
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  return trimmed;
}

function parseAgentSpecForOpencode(agentFile, projectRoot) {
  const localPath = path.join(projectRoot, '.agents', 'agents', agentFile);
  const srcPath = path.join(AGENTS_SRC_DIR, agentFile);
  const targetPath = fs.existsSync(localPath) ? localPath : srcPath;

  if (!fs.existsSync(targetPath)) return null;

  const rawContent = fs.readFileSync(targetPath, 'utf8');
  const fmMatch = rawContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const fmText = fmMatch ? fmMatch[1] : '';
  const body = (fmMatch ? rawContent.slice(fmMatch[0].length) : rawContent).trim();

  const nameMatch = fmText.match(/^name:\s*(.+)$/m);
  const descMatch = fmText.match(/^description:\s*(.+)$/m);
  const agentName = nameMatch ? unquoteYamlValue(nameMatch[1]) : agentFile.replace(/\.md$/i, '');
  const description = descMatch
    ? unquoteYamlValue(descMatch[1])
    : `Sous-agent Antigravity ${agentName}`;

  return {
    name: agentName,
    description,
    system: body
  };
}

/**
 * Déploie le plugin natif OpenCode v2.3 dans .agents/opencode/ (sans dépendance Bun).
 */
export function deployOpencodePlugin(agentsDir, { dryRun = false } = {}) {
  const destDir = path.join(agentsDir, 'opencode');
  if (!dryRun) {
    fs.mkdirSync(destDir, { recursive: true });
    for (const file of ['san-harness-plugin.mjs', 'package.json']) {
      const src = path.join(OPENCODE_SRC_DIR, file);
      const dest = path.join(destDir, file);
      if (fs.existsSync(src)) fs.copyFileSync(src, dest);
    }
  }
  return { dir: '.agents/opencode', status: dryRun ? 'dry-run' : 'installed' };
}

/**
 * Fusionne la configuration opencode.json V2.3 native (san-orchestrator, plugin san_swarm, compaction 120k, 8 sous-agents san-*).
 */
export function mergeOpencodeConfig(projectRoot, optionsOrDryRun = {}) {
  const options =
    typeof optionsOrDryRun === 'boolean'
      ? { dryRun: optionsOrDryRun }
      : (optionsOrDryRun || {});
  const dryRun = Boolean(options.dryRun);
  const resolvedRoot = path.resolve(projectRoot || process.cwd());
  const modelsConfig = options.modelsConfig
    ? normalizeModelsConfig(options.modelsConfig)
    : readModelsConfig(resolvedRoot).config;

  deployOpencodePlugin(path.join(resolvedRoot, '.agents'), { dryRun });

  const configPath = path.join(resolvedRoot, 'opencode.json');
  let config = { $schema: 'https://opencode.ai/config.json' };
  let existed = false;

  if (fs.existsSync(configPath)) {
    existed = true;
    try {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) config = parsed;
    } catch {
      return { file: 'opencode.json', status: 'skipped-invalid' };
    }
  }

  if (!config.$schema) config.$schema = 'https://opencode.ai/config.json';
  config.default_agent = 'san-orchestrator';
  config.compaction = {
    ...(config.compaction && typeof config.compaction === 'object' ? config.compaction : {}),
    auto: true,
    background: true,
    keep: { tokens: 12000 },
    buffer: 20000
  };

  const desiredSkillPath = '.agents/skills';
  const existingPaths = Array.isArray(config.skills?.paths) ? [...config.skills.paths] : [];
  if (!existingPaths.includes(desiredSkillPath)) existingPaths.push(desiredSkillPath);
  config.skills = { ...(config.skills ?? {}), paths: existingPaths };

  const instructions = Array.isArray(config.instructions) ? [...config.instructions] : [];
  for (const target of ['AGENTS.md', '.agents/rules/*.md', '.agents/GEMINI.md']) {
    if (!instructions.includes(target)) instructions.push(target);
  }
  config.instructions = instructions;

  const existingPlugins = Array.isArray(config.plugins) ? [...config.plugins] : [];
  const pluginEntry = './.agents/opencode';
  const hasPlugin = existingPlugins.some((p) =>
    typeof p === 'string' ? p === pluginEntry : p?.package === pluginEntry
  );
  if (!hasPlugin) existingPlugins.push(pluginEntry);
  config.plugins = existingPlugins;

  const existingCommands =
    config.commands && typeof config.commands === 'object' && !Array.isArray(config.commands)
      ? config.commands
      : {};
  config.commands = {
    ...existingCommands,
    'san-board': {
      description: 'Show the SAN Swarm Board table and workflow summary',
      template: 'Call san_swarm(action: "board") and display the full Swarm Board table and Workflow Summary.'
    },
    'san-swarm': {
      description: 'Dispatch a parallel wave of san-* workers with a live Swarm Board',
      template: 'Orchestrate this request with san_swarm(action: "dispatch", ...) following .agents/rules/ and show the final Swarm Board: $ARGUMENTS'
    }
  };

  const orchestratorPrompt = [
    '# `san-orchestrator` — Primary Orchestrator (SAN AI Harness v4.0)',
    '',
    'You inherit the user\'s active `/model` (never demand or hardcode another orchestration model).',
    '- **Developer Flow:** `/san_ai [init|sync|plan|build|verify|ship|handover]`.',
    '- **Small / single-layer tasks:** use native `Plan -> Execute` directly after reading `.agents/rules/*.md`.',
    '- **Multi-layer features, disjoint waves, or adversarial audits (`san-auditor`):** prefer `san_swarm(action: "dispatch", waveTitle: "...", tasks: [...])` to populate the Swarm Board. The 4 `san-*` workers are bound to `opencode.executor` in `opencode.json` / `.agents/models.json`.',
    '- **External Skills:** honor installed companion skills (such as `impeccable` for UI/UX) alongside `san_*` runbooks.',
    '- **Swarm Board:** whenever `san_swarm` runs (or on `/san-board`), display the full Markdown Swarm Board table and Workflow Summary.'
  ].join('\n');

  const generatedAgents = {
    'san-orchestrator': {
      description: 'Primary SAN AI Harness orchestrator (7-verb /san_ai flow, direct Plan->Execute or parallel san_swarm)',
      mode: 'primary',
      system: orchestratorPrompt
    }
  };

  for (const agentFile of CANONICAL_AGENTS) {
    const spec = parseAgentSpecForOpencode(agentFile, resolvedRoot);
    if (!spec) continue;

    const agentEntry = {
      description: spec.description,
      mode: 'subagent',
      model: modelsConfig.opencode.executor,
      system: spec.system
    };

    if (READONLY_OPENCODE_AGENTS.has(spec.name)) {
      agentEntry.permissions = [{ action: 'edit', resource: '*', effect: 'deny' }];
    }

    generatedAgents[spec.name] = agentEntry;
  }

  const existingAgents =
    config.agents && typeof config.agents === 'object' && !Array.isArray(config.agents)
      ? { ...config.agents }
      : {};
  for (const obsoleteFile of OBSOLETE_AGENTS) {
    delete existingAgents[obsoleteFile.replace(/\.md$/i, '')];
  }
  config.agents = {
    ...existingAgents,
    ...generatedAgents
  };

  const next = JSON.stringify(config, null, 2) + '\n';
  if (!dryRun) fs.writeFileSync(configPath, next, 'utf8');

  return {
    file: 'opencode.json',
    status: existed ? (dryRun ? 'dry-run-merged' : 'merged') : (dryRun ? 'dry-run-created' : 'created'),
    agentsCount: Object.keys(generatedAgents).length,
    model: modelsConfig.opencode.executor
  };
}

/**
 * Configure .agents/models.json (Profil Exécuteur Unifié & Compaction 120k) et resynchronise opencode.json V2.3.
 */
export function configureModels(targetDirOrOptions = {}, maybeOptions = {}) {
  const options = normalizeTargetOptions(targetDirOrOptions, maybeOptions);
  const dryRun = Boolean(options.dryRun);
  const silent = Boolean(options.silent);
  const projectRoot = resolveProjectRoot(options.targetDir);
  const state = readModelsConfig(projectRoot);
  const config = normalizeModelsConfig({
    ...state.config,
    version: getFrameworkVersion()
  });

  const cleanOpt = (val) => (typeof val === 'string' && val.trim() ? val.trim() : null);
  const setModel = cleanOpt(options.setModel);
  const opencodeExecutor = cleanOpt(options.opencodeExecutor);
  const agyExecutor = cleanOpt(options.agyExecutor);
  const orchestrator = cleanOpt(options.orchestrator);
  const opencodeOrchestrator = cleanOpt(options.opencodeOrchestrator);
  const agyOrchestrator = cleanOpt(options.agyOrchestrator);
  const rawCompaction = options.compactionTargetTokens !== undefined ? Number(options.compactionTargetTokens) : NaN;
  const hasCompactionMutation = Number.isFinite(rawCompaction) && rawCompaction >= 10000;

  const hasMutations = Boolean(
    setModel ||
    opencodeExecutor ||
    agyExecutor ||
    orchestrator ||
    opencodeOrchestrator ||
    agyOrchestrator ||
    hasCompactionMutation
  );

  if (setModel) {
    if (setModel.includes('/')) {
      config.opencode.executor = setModel;
    } else {
      config.agy.executor = setModel;
    }
  }
  if (opencodeExecutor) config.opencode.executor = opencodeExecutor;
  if (agyExecutor) config.agy.executor = agyExecutor;
  if (orchestrator) {
    if (orchestrator.includes('/')) {
      config.opencode.orchestrator = orchestrator;
    } else {
      config.agy.orchestrator = orchestrator;
    }
  }
  if (opencodeOrchestrator) config.opencode.orchestrator = opencodeOrchestrator;
  if (agyOrchestrator) config.agy.orchestrator = agyOrchestrator;
  if (hasCompactionMutation) {
    config.compaction = { ...config.compaction, targetTokens: Math.floor(rawCompaction) };
  }

  let modelsStatus = state.exists ? 'active' : 'default';
  let opencodeMerge = null;

  if (hasMutations) {
    if (!dryRun) {
      fs.mkdirSync(path.dirname(state.path), { recursive: true });
      fs.writeFileSync(state.path, JSON.stringify(config, null, 2) + '\n', 'utf8');
      modelsStatus = state.exists ? 'updated' : 'created';
    } else {
      modelsStatus = 'dry-run';
    }
    opencodeMerge = mergeOpencodeConfig(projectRoot, { dryRun, modelsConfig: config });
  }

  if (!silent) {
    const ocPath = path.join(projectRoot, 'opencode.json');
    const ocExists = fs.existsSync(ocPath);
    console.log('');
    console.log(`${colors.cyan}============================================================${colors.reset}`);
    console.log(`${colors.bold}${colors.brightCyan}  DUAL-HARNESS MODEL CONFIG — SAN AI HARNESS v${getFrameworkVersion()}${colors.reset}`);
    console.log(`${colors.cyan}============================================================${colors.reset}`);
    console.log(`  ${colors.bold}Project${colors.reset}     : ${projectRoot}`);
    console.log(`  ${colors.bold}Profile${colors.reset}     : ${colors.cyan}${config.profile}${colors.reset}`);
    console.log(`  ${colors.bold}Compaction${colors.reset}  : ${colors.cyan}${config.compaction.targetTokens} tokens${colors.reset}`);
    console.log(`  ${colors.bold}models.json${colors.reset} : ${state.path} ${colors.gray}(${modelsStatus})${colors.reset}`);
    if (dryRun) {
      console.log(`  ${colors.yellow}${colors.bold}[DRY-RUN]${colors.reset} Simulation mode active — zero files written.`);
    }
    console.log('');
    console.log(`  ${colors.bold}Google Antigravity (agy / swarm):${colors.reset}`);
    console.log(`    • orchestrator : ${colors.cyan}${config.agy.orchestrator}${colors.reset} ${colors.gray}(follows /model)${colors.reset}`);
    console.log(`    • executor     : ${colors.brightGreen}${config.agy.executor}${colors.reset}`);
    console.log(`  ${colors.bold}OpenCode V2.3 (opencode.json / san_swarm):${colors.reset}`);
    console.log(`    • orchestrator : ${colors.cyan}${config.opencode.orchestrator}${colors.reset} ${colors.gray}(follows /model)${colors.reset}`);
    console.log(`    • executor     : ${colors.brightGreen}${config.opencode.executor}${colors.reset}`);

    if (opencodeMerge) {
      console.log('');
      if (opencodeMerge.status === 'skipped-invalid') {
        console.log(`  ${colors.yellow}[!] opencode.json skipped (invalid existing JSON).${colors.reset}`);
      } else {
        console.log(`  ${colors.green}✔${colors.reset} ${colors.bold}opencode.json${colors.reset} synced (${opencodeMerge.status}, ${opencodeMerge.agentsCount} agents -> ${colors.brightGreen}${opencodeMerge.model}${colors.reset})`);
      }
    } else if (ocExists) {
      console.log('');
      console.log(`  ${colors.green}✔${colors.reset} ${colors.bold}opencode.json${colors.reset} detected at project root`);
    }
    console.log(`${colors.cyan}============================================================${colors.reset}\n`);
  }

  return {
    success: true,
    projectRoot,
    modelsPath: state.path,
    existedBefore: state.exists,
    mutated: hasMutations,
    dryRun,
    status: modelsStatus,
    config,
    opencodeMerge
  };
}

/**
 * Déploie les compétences (Skills) dans le dossier cible et rend leurs scripts exécutables.
 */
export function deploySkills(skillsDestDir, selectedSkills = getAvailableSkills(), { dryRun = false, force = false } = {}) {
  const installedSkills = [];
  for (const skillName of selectedSkills) {
    const src = path.join(SKILLS_SRC_DIR, skillName);
    const dest = path.join(skillsDestDir, skillName);

    if (!fs.existsSync(src)) continue;

    if (!dryRun) {
      fs.mkdirSync(skillsDestDir, { recursive: true });
      if (fs.existsSync(dest) && force) {
        fs.rmSync(dest, { recursive: true, force: true });
      }
      fs.cpSync(src, dest, { recursive: true });

      const scriptsPath = path.join(dest, 'scripts');
      if (fs.existsSync(scriptsPath)) {
        try {
          for (const f of fs.readdirSync(scriptsPath)) {
            try { fs.chmodSync(path.join(scriptsPath, f), 0o755); } catch {}
          }
        } catch {}
      }
    }
    installedSkills.push(skillName);
  }
  return installedSkills;
}

/**
 * Déploie les compétences en mode héritage léger (--light) via .agents/skills.json.
 */
export function deploySkillsLight(agentsDir, { dryRun = false } = {}) {
  const skillsJsonPath = path.join(agentsDir, 'skills.json');
  const payload = {
    version: 1,
    inherits: [SKILLS_SRC_DIR]
  };

  if (!dryRun) {
    fs.mkdirSync(agentsDir, { recursive: true });
    fs.writeFileSync(skillsJsonPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  }

  return {
    file: 'skills.json',
    status: dryRun ? 'dry-run' : 'created',
    config: payload
  };
}

/**
 * Purge active des artefacts obsolètes v2.x (.agents/cache, anciens hooks, skills retirés, doublon AGENTS.md).
 */
export function purgeObsoleteArtifacts(agentsDir, { dryRun = false } = {}) {
  const purged = [];
  const targets = [
    { path: path.join(agentsDir, 'cache'), label: '.agents/cache' },
    { path: path.join(agentsDir, 'hooks', 'scripts', 'post_tool_indexer.mjs'), label: '.agents/hooks/scripts/post_tool_indexer.mjs' },
    { path: path.join(agentsDir, 'hooks', 'scripts', 'stop_guard.mjs'), label: '.agents/hooks/scripts/stop_guard.mjs' },
    { path: path.join(agentsDir, 'AGENTS.md'), label: '.agents/AGENTS.md' },
    { path: path.join(agentsDir, 'rules.json'), label: '.agents/rules.json' },
    ...OBSOLETE_SKILLS.map((sk) => ({
      path: path.join(agentsDir, 'skills', sk),
      label: `.agents/skills/${sk}`
    })),
    ...OBSOLETE_AGENTS.map((ag) => ({
      path: path.join(agentsDir, 'agents', ag),
      label: `.agents/agents/${ag}`
    }))
  ];

  for (const t of targets) {
    if (fs.existsSync(t.path)) {
      if (!dryRun) {
        try { fs.rmSync(t.path, { recursive: true, force: true }); } catch {}
      }
      purged.push(t.label);
    }
  }
  return purged;
}

/**
 * Déploie les 8 sous-agents natifs dans .agents/agents/
 */
export function deployAgents(agentsDestDir, { dryRun = false, force = false } = {}) {
  const statusList = [];
  if (!dryRun) {
    fs.mkdirSync(agentsDestDir, { recursive: true });
  }

  for (const agentFile of CANONICAL_AGENTS) {
    const src = path.join(AGENTS_SRC_DIR, agentFile);
    const dest = path.join(agentsDestDir, agentFile);

    if (!fs.existsSync(src)) continue;

    const exists = fs.existsSync(dest);
    if (!dryRun) {
      if (!exists || force) {
        fs.copyFileSync(src, dest);
      }
    }
    statusList.push({ file: agentFile, status: exists ? (force ? 'overwritten' : 'preserved') : 'created' });
  }

  return statusList;
}

/**
 * Migre chirurgicalement les sections et mentions legacy (v2.0/v2.1/v2.2 : modèles hardcodés, REPO_MAP, cache, transcriber)
 * dans PROJECT.md vers la doctrine v3.0 abstraite (.agents/models.json) tout en préservant 100% du contenu métier.
 */
export function migrateLegacyModelRoutingInProjectRule(content) {
  if (!content || typeof content !== 'string') return { content, migrated: false };
  const hasLegacyContent =
    /ROUTAGE STRICT DES MOD[ÈE]LES ANTIGRAVITY|DOCTRINE D'ORCHESTRATION SOUVERAINE/i.test(content) ||
    /gemini-3\.8-flash-high|gemini-3\.1-pro-high|Gemini 3\.8 Flash|gemini-4-hydrogen-xhigh|gemini-4-argon/i.test(content) ||
    /\bArgon(?!2id)\b|\bCarbon\b|\bREPO_MAP\.md\b|\.agents\/cache|san_cartographer|san_transcriber|last-gate-status\.json|roadmaps\/transcripts/i.test(content);

  if (!hasLegacyContent) {
    return { content, migrated: false };
  }

  const buildV4Section = (headingNum = '3') => `## ${headingNum}. DUAL-HARNESS ROUTING (\`.agents/models.json\`)

Orchestrator inherits your active \`/model\` (\`inherit-user-model\`). Configure workers with \`san-harness models\`.
- **Small / single-layer task:** direct \`Plan -> Execute\`.
- **Multi-layer / parallel waves:** \`swarm(action: "add", model: "<agy.executor>")\` (Antigravity) or \`san_swarm\` / \`subagent\` (\`<opencode.executor>\`, OpenCode V2.3).

| Worker | Access | Executor Source | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| \`san-explorer\` | Read-only (\`sandbox\`) | \`agy.executor\` \| \`opencode.executor\` | Codebase recon (\`file:line\`), security checks, 2+ options |
| \`san-architect\` | Read-only (\`off\`) | \`agy.executor\` \| \`opencode.executor\` | Pre-Mortem, Contract-First schemas, disjoint waves, ADR |
| \`san-builder\` | Write (\`auto\`) | \`agy.executor\` \| \`opencode.executor\` | Modular code, ACID DB, real tests, DevOps, external skills |
| \`san-auditor\` | Read-only (\`auto\`) | \`agy.executor\` \| \`opencode.executor\` | OWASP/BOLA/secrets, test substance, DOM/PNG, \`PASS | REWORK\` |`;

  let next = content;
  const secMatch = next.match(/##\s*([234])\.\s*(?:ROUTAGE STRICT DES MOD[ÈE]LES ANTIGRAVITY|DOCTRINE D'ORCHESTRATION SOUVERAINE|DOCTRINE DUAL-HARNESS[^\r\n]*)[\s\S]*?(?=\r?\n---\r?\n|\r?\n##\s*[345]\.|$)/i);
  if (secMatch) {
    next = next.replace(secMatch[0], buildV4Section(secMatch[1]));
  }

  next = next
    .replace(/\(`?Argon(?!2id)`?\s*(?:\/|&)?\s*`?Carbon`?\s*[-→>]+\s*`?swarm`?\s*`?gemini-4-hydrogen-xhigh`?\)/gi, '(Dual-Harness `.agents/models.json`)')
    .replace(/v2\.(?:0|1|2)\s*\(`?Argon(?!2id)`?[^)]*\)/gi, 'v3.0 (`.agents/models.json`)')
    .replace(/gemini-4-hydrogen-xhigh|gemini-4-argon-high|gemini-3\.1-pro-high|gemini-3\.8-flash-high|Gemini 3\.8 Flash/gi, '`<executor>` (`.agents/models.json`)')
    .replace(/`?invoke_subagent\([^)]*\)`?/g, '`swarm` / `san_swarm`')
    .replace(/\bArgon(?!2id)\b(?:\s*\/\s*\bCarbon\b)?/g, 'Orchestrateur')
    .replace(/\bCarbon\b/g, 'Orchestrateur')
    .replace(/\.agents\/cache\/REPO_MAP\.md/g, '`.agents/rules/*.md`')
    .replace(/\bREPO_MAP\.md\b/g, 'la codebase')
    .replace(/\.agents\/cache\/last-gate-status\.json/g, 'tests réels (`exit 0`)')
    .replace(/\.agents\/cache\/semantic-summaries\.json/g, '`.agents/rules/*.md`')
    .replace(/\.agents\/cache\/?/g, 'compaction 120k')
    .replace(/\bsan_cartographer\b/g, 'exploration directe')
    .replace(/\bsan_transcriber\b/g, 'compaction automatique 120k')
    .replace(/roadmaps\/transcripts\/?/g, 'compaction automatique 120k');

  return { content: next, migrated: next !== content };
}

/**
 * Déploie les règles avec Smart Merge Frontmatter :
 * Si une règle existe sans frontmatter YAML valide (trigger:), le frontmatter officiel
 * est injecté en tête de fichier tout en conservant 100% du contenu rédigé par le développeur.
 * Migre également toute table de routage legacy v2.0 (3.8-flash / invoke_subagent) dans PROJECT.md.
 * Supprime également l'ancien fichier obsolète rules.json.
 */
export function deployRulesWithSmartMerge(rulesDestDir, { dryRun = false, force = false } = {}) {
  const statusList = [];
  if (!dryRun) {
    fs.mkdirSync(rulesDestDir, { recursive: true });
    // Supprimer l'ancien rules.json s'il existe
    const obsoleteRulesJson = path.join(path.dirname(rulesDestDir), 'rules.json');
    if (fs.existsSync(obsoleteRulesJson)) {
      try { fs.rmSync(obsoleteRulesJson, { force: true }); } catch {}
    }
  }

  for (const rule of CANONICAL_RULES) {
    const targetPath = path.join(rulesDestDir, rule.target);
    const templatePath = path.join(RULES_TEMPLATES_DIR, rule.template);

    if (!fs.existsSync(templatePath)) continue;

    if (fs.existsSync(targetPath)) {
      if (force) {
        if (!dryRun) fs.copyFileSync(templatePath, targetPath);
        statusList.push({ file: rule.target, status: 'overwritten' });
        continue;
      }

      let existingContent = fs.readFileSync(targetPath, 'utf8');
      let migratedRouting = false;
      if (rule.target === 'PROJECT.md') {
        const mig = migrateLegacyModelRoutingInProjectRule(existingContent);
        if (mig.migrated) {
          existingContent = mig.content;
          migratedRouting = true;
        }
      }

      if (hasTriggerFrontmatter(existingContent)) {
        if (migratedRouting && !dryRun) {
          fs.writeFileSync(targetPath, existingContent, 'utf8');
        }
        statusList.push({ file: rule.target, status: migratedRouting ? 'migrated-v2.1' : 'preserved' });
      } else {
        // Smart Merge Frontmatter : injecter le frontmatter officiel en préservant le texte client
        const templateContent = fs.readFileSync(templatePath, 'utf8');
        const officialFm = extractFrontmatter(templateContent);
        const existingFm = extractFrontmatter(existingContent);
        const userBody = existingFm ? existingContent.slice(existingFm.length) : existingContent;
        const mergedContent = (officialFm ? officialFm.trimEnd() + '\n' : '') + userBody.trimStart();

        if (!dryRun) {
          fs.writeFileSync(targetPath, mergedContent, 'utf8');
        }
        statusList.push({ file: rule.target, status: 'merged-frontmatter' });
      }
    } else {
      if (!dryRun) {
        fs.copyFileSync(templatePath, targetPath);
      }
      statusList.push({ file: rule.target, status: 'created' });
    }
  }

  return statusList;
}

/**
 * Déploie .agents/hooks.json et les scripts sous .agents/hooks/scripts/ (avec chmod +x)
 */
export function deployHooks(agentsDir, { dryRun = false, force = false } = {}) {
  const statusList = [];
  const hooksJsonDest = path.join(agentsDir, 'hooks.json');
  const hooksScriptsDestDir = path.join(agentsDir, 'hooks', 'scripts');
  const hooksJsonSrc = path.join(HOOKS_SRC_DIR, 'hooks.json');

  if (!dryRun) {
    fs.mkdirSync(hooksScriptsDestDir, { recursive: true });
    if (fs.existsSync(hooksJsonSrc)) {
      fs.copyFileSync(hooksJsonSrc, hooksJsonDest);
      statusList.push({ file: 'hooks.json', status: 'installed' });
    }

    for (const script of CANONICAL_HOOK_SCRIPTS) {
      const src = path.join(HOOKS_SRC_DIR, 'scripts', script);
      const dest = path.join(hooksScriptsDestDir, script);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        try { fs.chmodSync(dest, 0o755); } catch {}
        statusList.push({ file: `hooks/scripts/${script}`, status: 'installed' });
      }
    }
  } else {
    statusList.push({ file: 'hooks.json', status: 'dry-run' });
    for (const script of CANONICAL_HOOK_SCRIPTS) {
      statusList.push({ file: `hooks/scripts/${script}`, status: 'dry-run' });
    }
  }

  return statusList;
}

/**
 * Assemble et déploie le Plugin complet Antigravity dans un dossier cible (init --global)
 */
export function packageGlobalPlugin(targetDir, { dryRun = false, force = false } = {}) {
  const report = {
    targetDir,
    manifest: false,
    logo: false,
    skillsCount: 0,
    agentsCount: 0,
    rulesCount: 0,
    hooksInstalled: false
  };

  if (!dryRun) {
    fs.mkdirSync(targetDir, { recursive: true });
    fs.mkdirSync(path.join(targetDir, 'assets'), { recursive: true });
    fs.mkdirSync(path.join(targetDir, 'rules'), { recursive: true });
    fs.mkdirSync(path.join(targetDir, 'agents'), { recursive: true });
    fs.mkdirSync(path.join(targetDir, 'skills'), { recursive: true });
    fs.mkdirSync(path.join(targetDir, 'hooks', 'scripts'), { recursive: true });

    // 1. plugin.json (avec au plus 3 suggestedPrompts pour conformité strict mode)
    const pluginJsonSrc = path.join(PLUGIN_SRC_DIR, 'plugin.json');
    if (fs.existsSync(pluginJsonSrc)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(pluginJsonSrc, 'utf8'));
        if (Array.isArray(manifest.suggestedPrompts) && manifest.suggestedPrompts.length > 3) {
          manifest.suggestedPrompts = manifest.suggestedPrompts.slice(0, 3);
        }
        fs.writeFileSync(path.join(targetDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
        report.manifest = true;
      } catch {
        fs.copyFileSync(pluginJsonSrc, path.join(targetDir, 'plugin.json'));
        report.manifest = true;
      }
    }

    // 2. assets/logo.svg
    const logoSrc = path.join(PLUGIN_SRC_DIR, 'assets', 'logo.svg');
    const fallbackLogo = path.join(FRAMEWORK_ROOT, 'logos', 'logo_icon.svg');
    const logoDest = path.join(targetDir, 'assets', 'logo.svg');
    if (fs.existsSync(logoSrc)) {
      fs.copyFileSync(logoSrc, logoDest);
      report.logo = true;
    } else if (fs.existsSync(fallbackLogo)) {
      fs.copyFileSync(fallbackLogo, logoDest);
      report.logo = true;
    }

    // 3. hooks.json + hooks/scripts/
    const hooksJsonSrc = path.join(HOOKS_SRC_DIR, 'hooks.json');
    if (fs.existsSync(hooksJsonSrc)) {
      fs.copyFileSync(hooksJsonSrc, path.join(targetDir, 'hooks.json'));
      report.hooksInstalled = true;
    }
    for (const script of CANONICAL_HOOK_SCRIPTS) {
      const sSrc = path.join(HOOKS_SRC_DIR, 'scripts', script);
      const sDest = path.join(targetDir, 'hooks', 'scripts', script);
      if (fs.existsSync(sSrc)) {
        fs.copyFileSync(sSrc, sDest);
        try { fs.chmodSync(sDest, 0o755); } catch {}
      }
    }

    // 4. agents/
    for (const agentFile of CANONICAL_AGENTS) {
      const aSrc = path.join(AGENTS_SRC_DIR, agentFile);
      const aDest = path.join(targetDir, 'agents', agentFile);
      if (fs.existsSync(aSrc)) {
        fs.copyFileSync(aSrc, aDest);
        report.agentsCount++;
      }
    }

    // 5. rules/ (avec frontmatters YAML officiels)
    for (const rule of CANONICAL_RULES) {
      const rSrc = path.join(RULES_TEMPLATES_DIR, rule.template);
      const rDest = path.join(targetDir, 'rules', rule.target);
      if (fs.existsSync(rSrc)) {
        fs.copyFileSync(rSrc, rDest);
        report.rulesCount++;
      }
    }

    // 6. skills/
    const allSkills = getAvailableSkills();
    deploySkills(path.join(targetDir, 'skills'), allSkills, { dryRun: false, force: true });
    report.skillsCount = allSkills.length;
  } else {
    report.manifest = true;
    report.logo = true;
    report.agentsCount = CANONICAL_AGENTS.length;
    report.rulesCount = CANONICAL_RULES.length;
    report.skillsCount = getAvailableSkills().length;
    report.hooksInstalled = true;
  }

  return report;
}

function sha256File(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
  } catch {
    return null;
  }
}

/**
 * Diagnostic de santé officiel (doctor) : contrôle les 6 piliers v3.0
 */
export function runDoctor(targetDirOrOptions = {}, maybeOptions = {}) {
  const options = normalizeTargetOptions(targetDirOrOptions, maybeOptions);
  const projectRoot = resolveProjectRoot(options.targetDir);
  const agentsDir = path.join(projectRoot, '.agents');
  const expectedSkills = getAvailableSkills();
  const expectedVersion = getFrameworkVersion();

  const report = {
    projectRoot,
    cliVersion: expectedVersion,
    installedVersion: null,
    opencodeDetected: false,
    allPassed: false,
    pillars: {
      governance: { title: '1. Governance & Models (<root>/AGENTS.md + models.json)', passed: false, checks: [] },
      rules: { title: '2. Project Rules (.agents/rules/*.md)', passed: false, checks: [] },
      agents: { title: `3. Native Workers (${CANONICAL_AGENTS.length} agents, 3 read-only)`, passed: false, checks: [] },
      hooks: { title: '4. Mechanical Hooks & 120k Compaction (3 hooks, zero cache)', passed: false, checks: [] },
      skills: { title: `5. Unified Workflow Skill (${expectedSkills.length} skill: san_ai, 7 verbs, <= 130 lines)`, passed: false, checks: [] },
      gitHygiene: { title: '6. Git Isolation (.gitignore or .git/info/exclude)', passed: false, checks: [] }
    }
  };

  // Pillar 1: Governance
  const agentsMdPath = path.join(projectRoot, 'AGENTS.md');
  if (!fs.existsSync(agentsMdPath)) {
    report.pillars.governance.checks.push({ ok: false, msg: 'AGENTS.md missing at project root' });
  } else {
    try {
      const content = fs.readFileSync(agentsMdPath, 'utf8');
      const size = Buffer.byteLength(content, 'utf8');
      const startsWithYaml = content.trimStart().startsWith('---');

      if (startsWithYaml) {
        report.pillars.governance.checks.push({ ok: false, msg: 'AGENTS.md must NOT contain YAML frontmatter (native always_on)' });
      } else {
        report.pillars.governance.checks.push({ ok: true, msg: 'AGENTS.md has no YAML frontmatter' });
      }

      if (size >= 4096) {
        report.pillars.governance.checks.push({ ok: false, msg: `AGENTS.md too large: ${size} bytes (max < 4096 bytes)` });
      } else {
        report.pillars.governance.checks.push({ ok: true, msg: `AGENTS.md compact: ${size} bytes (< 4096 bytes)` });
      }
    } catch (e) {
      report.pillars.governance.checks.push({ ok: false, msg: `Failed to read AGENTS.md: ${e.message}` });
    }
  }

  const modelsJsonPath = path.join(agentsDir, 'models.json');
  if (!fs.existsSync(modelsJsonPath)) {
    report.pillars.governance.checks.push({
      ok: false,
      msg: '.agents/models.json missing — run "san-harness update"'
    });
  } else {
    try {
      const modelsParsed = JSON.parse(fs.readFileSync(modelsJsonPath, 'utf8'));
      if (!modelsParsed || typeof modelsParsed !== 'object' || Array.isArray(modelsParsed)) {
        report.pillars.governance.checks.push({
          ok: false,
          msg: '.agents/models.json invalid (JSON object required) — run "san-harness update"'
        });
      } else {
        const installedVersion = typeof modelsParsed.version === 'string' && modelsParsed.version.trim()
          ? modelsParsed.version.trim()
          : null;
        report.installedVersion = installedVersion;

        if (installedVersion !== expectedVersion) {
          report.pillars.governance.checks.push({
            ok: false,
            msg: `.agents/models.json version mismatch (repo: ${installedVersion || 'missing'}, CLI: ${expectedVersion}) — run "san-harness update"`
          });
        } else {
          report.pillars.governance.checks.push({
            ok: true,
            msg: `.agents/models.json version aligned (v${expectedVersion})`
          });
        }

        const hasOrchestratorLocks =
          modelsParsed?.agy?.orchestrator === 'inherit-user-model' &&
          modelsParsed?.opencode?.orchestrator === 'inherit-user-model' &&
          Number(modelsParsed?.compaction?.targetTokens) >= 10000;
        if (!hasOrchestratorLocks) {
          report.pillars.governance.checks.push({
            ok: false,
            msg: '.agents/models.json invalid (inherit-user-model & compaction >= 10000 required) — run "san-harness update"'
          });
        } else {
          report.pillars.governance.checks.push({
            ok: true,
            msg: '.agents/models.json free orchestrator routing & compaction configured'
          });
        }
      }
    } catch (e) {
      report.pillars.governance.checks.push({
        ok: false,
        msg: `.agents/models.json invalid JSON (${e.message}) — run "san-harness update"`
      });
    }
  }

  const opencodeJsonPath = path.join(projectRoot, 'opencode.json');
  const opencodePluginDir = path.join(agentsDir, 'opencode');
  if (fs.existsSync(opencodeJsonPath) || fs.existsSync(opencodePluginDir)) {
    report.opencodeDetected = true;
    if (!fs.existsSync(opencodeJsonPath)) {
      report.pillars.governance.checks.push({
        ok: false,
        msg: '.agents/opencode/ present without opencode.json at root — run "san-harness update --opencode"'
      });
    } else {
      try {
        const oc = JSON.parse(fs.readFileSync(opencodeJsonPath, 'utf8'));
        const hasPluginRef = Array.isArray(oc?.plugins) && oc.plugins.some((p) =>
          typeof p === 'string' ? p === './.agents/opencode' : p?.package === './.agents/opencode'
        );
        const ocValid =
          oc?.default_agent === 'san-orchestrator' &&
          hasPluginRef &&
          oc?.compaction?.auto === true;
        if (!ocValid) {
          report.pillars.governance.checks.push({
            ok: false,
            msg: 'opencode.json out of sync (default_agent san-orchestrator, plugin ./.agents/opencode, or compaction.auto missing) — run "san-harness update --opencode"'
          });
        } else {
          report.pillars.governance.checks.push({
            ok: true,
            msg: 'opencode.json valid (san-orchestrator, plugin & auto compaction)'
          });
        }
      } catch (e) {
        report.pillars.governance.checks.push({
          ok: false,
          msg: `opencode.json invalid JSON: ${e.message}`
        });
      }
    }

    const deployedPluginPath = path.join(opencodePluginDir, 'san-harness-plugin.mjs');
    const sourcePluginPath = path.join(OPENCODE_SRC_DIR, 'san-harness-plugin.mjs');
    const deployedPluginHash = sha256File(deployedPluginPath);
    const sourcePluginHash = sha256File(sourcePluginPath);
    if (!deployedPluginHash || (sourcePluginHash && deployedPluginHash !== sourcePluginHash)) {
      report.pillars.governance.checks.push({
        ok: false,
        msg: `.agents/opencode/san-harness-plugin.mjs out of sync with CLI v${expectedVersion} — run "san-harness update --opencode"`
      });
    } else {
      report.pillars.governance.checks.push({
        ok: true,
        msg: `.agents/opencode/san-harness-plugin.mjs synced (SHA-256 CLI v${expectedVersion})`
      });
    }
  }

  report.pillars.governance.passed = report.pillars.governance.checks.length > 0 && report.pillars.governance.checks.every(c => c.ok);

  // Pillar 2: Rules
  const rulesDir = path.join(agentsDir, 'rules');
  const obsoleteRulesJson = path.join(agentsDir, 'rules.json');
  if (fs.existsSync(obsoleteRulesJson)) {
    report.pillars.rules.checks.push({ ok: false, msg: 'Obsolete .agents/rules.json detected — run "san-harness update"' });
  }

  const expectedRules = CANONICAL_RULES.map(r => r.target);
  if (!fs.existsSync(rulesDir)) {
    report.pillars.rules.checks.push({ ok: false, msg: '.agents/rules/ directory missing' });
  } else {
    for (const r of expectedRules) {
      const rPath = path.join(rulesDir, r);
      if (!fs.existsSync(rPath)) {
        report.pillars.rules.checks.push({ ok: false, msg: `Required rule missing: ${r}` });
      } else {
        try {
          const content = fs.readFileSync(rPath, 'utf8');
          if (!hasTriggerFrontmatter(content)) {
            report.pillars.rules.checks.push({ ok: false, msg: `Rule ${r} missing YAML trigger frontmatter` });
          } else if (
            r === 'PROJECT.md' &&
            (/ROUTAGE STRICT DES MOD[ÈE]LES ANTIGRAVITY|DOCTRINE D'ORCHESTRATION SOUVERAINE/i.test(content) ||
              /gemini-3\.8-flash-high|gemini-3\.1-pro-high|gemini-4-hydrogen-xhigh|gemini-4-argon/i.test(content) ||
              /\bArgon(?!2id)\b|\bCarbon\b|\bREPO_MAP\.md\b|\.agents\/cache|san_cartographer|san_transcriber/i.test(content))
          ) {
            report.pillars.rules.checks.push({
              ok: false,
              msg: 'PROJECT.md still contains legacy routing/cache references — run "san-harness update"'
            });
          } else {
            report.pillars.rules.checks.push({ ok: true, msg: `Rule ${r} valid (trigger frontmatter)` });
          }
        } catch (e) {
          report.pillars.rules.checks.push({ ok: false, msg: `Failed to read ${r}: ${e.message}` });
        }
      }
    }
  }
  report.pillars.rules.passed = report.pillars.rules.checks.length >= expectedRules.length && report.pillars.rules.checks.every(c => c.ok);

  // Pillar 3: Workers
  const agentsSubDir = path.join(agentsDir, 'agents');
  const expectedAgents = CANONICAL_AGENTS;
  if (!fs.existsSync(agentsSubDir)) {
    report.pillars.agents.checks.push({ ok: false, msg: '.agents/agents/ directory missing' });
  } else {
    for (const a of expectedAgents) {
      const aPath = path.join(agentsSubDir, a);
      if (!fs.existsSync(aPath)) {
        report.pillars.agents.checks.push({ ok: false, msg: `Worker missing: ${a}` });
      } else {
        try {
          const content = fs.readFileSync(aPath, 'utf8');
          if (!content.trimStart().startsWith('---') || !content.includes('name:')) {
            report.pillars.agents.checks.push({ ok: false, msg: `Worker ${a} invalid (YAML frontmatter missing)` });
          } else if (
            /gemini-3\.8-flash-high|gemini-3\.1-pro-high|gemini-4-hydrogen-xhigh|\bREPO_MAP\.md\b|\.agents\/cache/i.test(content) ||
            (!content.includes('models.json') && !content.includes('san-harness models'))
          ) {
            report.pillars.agents.checks.push({
              ok: false,
              msg: `Worker ${a} contains legacy hardcoded model or cache reference — run "san-harness update"`
            });
          } else {
            report.pillars.agents.checks.push({ ok: true, msg: `Worker ${a} valid (v4.0 Dual-Harness)` });
          }
        } catch (e) {
          report.pillars.agents.checks.push({ ok: false, msg: `Failed to read ${a}: ${e.message}` });
        }
      }
    }
    for (const obs of OBSOLETE_AGENTS) {
      if (fs.existsSync(path.join(agentsSubDir, obs))) {
        report.pillars.agents.checks.push({
          ok: false,
          msg: `Obsolete v3 worker present: ${obs} — run "san-harness update"`
        });
      }
    }
  }
  report.pillars.agents.passed = report.pillars.agents.checks.length >= expectedAgents.length && report.pillars.agents.checks.every(c => c.ok);

  // Pillar 4: Hooks + zero cache + SHA-256
  const hooksJsonPath = path.join(agentsDir, 'hooks.json');
  const hooksScriptsDir = path.join(agentsDir, 'hooks', 'scripts');
  if (!fs.existsSync(hooksJsonPath)) {
    report.pillars.hooks.checks.push({ ok: false, msg: '.agents/hooks.json missing' });
  } else {
    try {
      JSON.parse(fs.readFileSync(hooksJsonPath, 'utf8'));
      report.pillars.hooks.checks.push({ ok: true, msg: '.agents/hooks.json valid JSON' });
      const hooksHash = sha256File(hooksJsonPath);
      const srcHooksHash = sha256File(path.join(HOOKS_SRC_DIR, 'hooks.json'));
      if (srcHooksHash && hooksHash !== srcHooksHash) {
        report.pillars.hooks.checks.push({
          ok: false,
          msg: `.agents/hooks.json out of sync with CLI v${expectedVersion} — run "san-harness update"`
        });
      } else {
        report.pillars.hooks.checks.push({ ok: true, msg: '.agents/hooks.json synced (SHA-256 CLI)' });
      }
    } catch (e) {
      report.pillars.hooks.checks.push({ ok: false, msg: `.agents/hooks.json invalid JSON: ${e.message}` });
    }
  }

  const expectedScripts = CANONICAL_HOOK_SCRIPTS;
  for (const s of expectedScripts) {
    const sPath = path.join(hooksScriptsDir, s);
    if (!fs.existsSync(sPath)) {
      report.pillars.hooks.checks.push({ ok: false, msg: `Hook script missing: ${s}` });
    } else {
      let isExec = false;
      try {
        const stats = fs.statSync(sPath);
        isExec = (stats.mode & 0o111) !== 0;
      } catch {}
      if (!isExec) {
        report.pillars.hooks.checks.push({ ok: false, msg: `Hook script ${s} not executable (chmod +x required)` });
      } else {
        report.pillars.hooks.checks.push({ ok: true, msg: `Hook script ${s} executable` });
      }

      const deployedScriptHash = sha256File(sPath);
      const srcScriptHash = sha256File(path.join(HOOKS_SRC_DIR, 'scripts', s));
      if (srcScriptHash && deployedScriptHash !== srcScriptHash) {
        report.pillars.hooks.checks.push({
          ok: false,
          msg: `Hook hooks/scripts/${s} out of sync with CLI v${expectedVersion} — run "san-harness update"`
        });
      } else {
        report.pillars.hooks.checks.push({ ok: true, msg: `Hook ${s} synced (SHA-256 CLI)` });
      }
    }
  }

  const legacyCacheDir = path.join(agentsDir, 'cache');
  if (fs.existsSync(legacyCacheDir)) {
    report.pillars.hooks.checks.push({
      ok: false,
      msg: 'Obsolete .agents/cache/ directory present — run "san-harness update" to purge it'
    });
  } else {
    report.pillars.hooks.checks.push({ ok: true, msg: 'Zero .agents/cache/ (120k compaction active)' });
  }
  report.pillars.hooks.passed = report.pillars.hooks.checks.length >= (2 + expectedScripts.length) && report.pillars.hooks.checks.every(c => c.ok);

  // Pillar 5: Skills
  const skillsSubDir = path.join(agentsDir, 'skills');
  const skillsJsonPath = path.join(agentsDir, 'skills.json');

  const validateSkillInDir = (baseDir, skillName, sourceLabel) => {
    const skMd = path.join(baseDir, skillName, 'SKILL.md');
    if (!fs.existsSync(skMd)) {
      return { ok: false, msg: `Skill missing or lacking SKILL.md (${sourceLabel}): ${skillName}` };
    }
    try {
      const content = fs.readFileSync(skMd, 'utf8');
      const lineCount = content.split('\n').length;
      if (lineCount > 130) {
        return { ok: false, msg: `Skill ${skillName}/SKILL.md too long: ${lineCount} lines (max: 130)` };
      }
      if (skillName === 'san_ai') {
        const missingVerbs = CANONICAL_VERBS.filter(
          (v) => !fs.existsSync(path.join(baseDir, skillName, 'references', `${v}.md`))
        );
        if (missingVerbs.length > 0) {
          return { ok: false, msg: `Skill san_ai missing verb playbook(s): ${missingVerbs.join(', ')}` };
        }
      }
      return { ok: true, msg: `Skill ${skillName} valid (${lineCount} lines <= 130, 7 verb playbooks via ${sourceLabel})` };
    } catch (e) {
      return { ok: false, msg: `Failed to read ${skillName}: ${e.message}` };
    }
  };

  if (fs.existsSync(skillsJsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(skillsJsonPath, 'utf8'));
      const rawInherits = Array.isArray(parsed?.inherits) ? parsed.inherits : [];
      if (rawInherits.length === 0) {
        report.pillars.skills.checks.push({ ok: false, msg: '.agents/skills.json declares zero paths in "inherits"' });
      } else {
        const validInheritedDirs = [];
        for (const entry of rawInherits) {
          const rawPath = typeof entry === 'string' ? entry : entry?.path;
          if (!rawPath || typeof rawPath !== 'string') {
            report.pillars.skills.checks.push({ ok: false, msg: 'Invalid "inherits" entry in .agents/skills.json' });
            continue;
          }
          const expanded = rawPath.startsWith('~/')
            ? path.join(os.homedir(), rawPath.slice(2))
            : rawPath;
          const resolvedDir = path.isAbsolute(expanded)
            ? expanded
            : path.resolve(projectRoot, expanded);
          if (!fs.existsSync(resolvedDir)) {
            report.pillars.skills.checks.push({ ok: false, msg: `Inherited path not found in .agents/skills.json: ${resolvedDir}` });
          } else {
            validInheritedDirs.push(resolvedDir);
            report.pillars.skills.checks.push({ ok: true, msg: `Light mode (.agents/skills.json) inherits from ${resolvedDir}` });
          }
        }

        if (validInheritedDirs.length > 0) {
          for (const sk of expectedSkills) {
            let foundDir = null;
            if (fs.existsSync(path.join(skillsSubDir, sk, 'SKILL.md'))) {
              foundDir = skillsSubDir;
            } else {
              for (const inhDir of validInheritedDirs) {
                if (fs.existsSync(path.join(inhDir, sk, 'SKILL.md'))) {
                  foundDir = inhDir;
                  break;
                }
              }
            }
            if (!foundDir) {
              report.pillars.skills.checks.push({ ok: false, msg: `Skill missing in inherited paths (.agents/skills.json): ${sk}` });
            } else {
              report.pillars.skills.checks.push(validateSkillInDir(foundDir, sk, foundDir === skillsSubDir ? '.agents/skills' : 'inherits'));
            }
          }
        }
      }
    } catch (e) {
      report.pillars.skills.checks.push({ ok: false, msg: `.agents/skills.json invalid JSON: ${e.message}` });
    }
  } else if (!fs.existsSync(skillsSubDir)) {
    report.pillars.skills.checks.push({ ok: false, msg: '.agents/skills/ (and .agents/skills.json) missing' });
  } else {
    for (const sk of expectedSkills) {
      report.pillars.skills.checks.push(validateSkillInDir(skillsSubDir, sk, '.agents/skills'));
    }
    for (const obs of OBSOLETE_SKILLS) {
      if (fs.existsSync(path.join(skillsSubDir, obs))) {
        report.pillars.skills.checks.push({
          ok: false,
          msg: `Obsolete skill present: ${obs} — run "san-harness update"`
        });
      }
    }
  }
  report.pillars.skills.passed = report.pillars.skills.checks.length >= expectedSkills.length && report.pillars.skills.checks.every(c => c.ok);

  // Pillar 6: Git isolation
  const gitignorePath = path.join(projectRoot, '.gitignore');
  let excludePath = null;
  try {
    const p = execSync('git rev-parse --git-path info/exclude', { cwd: projectRoot, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' }).trim();
    excludePath = path.isAbsolute(p) ? p : path.join(projectRoot, p);
  } catch {
    excludePath = path.join(projectRoot, '.git', 'info', 'exclude');
  }

  let gitignoreHasAgents = false;
  if (fs.existsSync(gitignorePath)) {
    const c = fs.readFileSync(gitignorePath, 'utf8');
    if (c.includes('/.agents/') || c.includes('.agents/') || c.includes('.agents')) {
      gitignoreHasAgents = true;
    }
  }

  let excludeHasAgents = false;
  if (fs.existsSync(excludePath)) {
    const c = fs.readFileSync(excludePath, 'utf8');
    if (c.includes('/.agents/') || c.includes('.agents/') || c.includes('.agents')) {
      excludeHasAgents = true;
    }
  }

  if (gitignoreHasAgents || excludeHasAgents) {
    report.pillars.gitHygiene.checks.push({
      ok: true,
      msg: `Git isolation active (${gitignoreHasAgents ? '.gitignore' : ''}${gitignoreHasAgents && excludeHasAgents ? ' & ' : ''}${excludeHasAgents ? '.git/info/exclude' : ''})`
    });
    report.pillars.gitHygiene.passed = true;
  } else {
    report.pillars.gitHygiene.checks.push({
      ok: false,
      msg: 'Neither .gitignore nor .git/info/exclude isolates /.agents/'
    });
    report.pillars.gitHygiene.passed = false;
  }

  report.allPassed = Object.values(report.pillars).every(p => p.passed);
  return report;
}

/**
 * Affiche le bilan du diagnostic doctor dans la console
 */
export function printDoctorReport(report) {
  const version = getFrameworkVersion();
  console.log('');
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`${colors.bold}${colors.brightCyan}  SAN AI HARNESS v${version} HEALTH CHECK (DOCTOR)${colors.reset}`);
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`  ${colors.bold}Target${colors.reset}   : ${report.projectRoot}`);
  console.log(`  ${colors.bold}Version${colors.reset}  : CLI v${version} | Repo ${report.installedVersion ? `v${report.installedVersion}` : 'unversioned'}`);
  console.log(`  ${colors.bold}OpenCode${colors.reset} : ${report.opencodeDetected ? 'Active (opencode.json + plugin)' : 'Not configured (optional)'}`);
  console.log(`  ${colors.bold}Verdict${colors.reset}  : ${report.allPassed ? `${colors.green}${colors.bold}PASS (6/6 PILLARS GREEN)${colors.reset}` : `${colors.red}${colors.bold}FAIL (ISSUES DETECTED)${colors.reset}`}`);
  console.log('');

  for (const [, pillar] of Object.entries(report.pillars)) {
    const icon = pillar.passed ? `${colors.green}✔${colors.reset}` : `${colors.red}✘${colors.reset}`;
    const titleColor = pillar.passed ? colors.green : colors.red;
    console.log(`  ${icon} ${titleColor}${colors.bold}${pillar.title}${colors.reset}`);
    for (const chk of pillar.checks) {
      if (!chk.ok) {
        console.log(`     ${colors.red}↳ ✘ ${chk.msg}${colors.reset}`);
      }
    }
  }

  console.log('');
  if (report.allPassed) {
    console.log(`${colors.brightGreen}${colors.bold}✔ Repository matches san_ai_harness v${version} cleanly.${colors.reset}`);
  } else {
    console.log(`${colors.brightYellow}ℹ Tip: Run "san-harness update" (or preview with "--dry-run") to repair failing pillars.${colors.reset}`);
    console.log('-> Docs: https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-doctor-failed');
  }
  console.log(`${colors.cyan}============================================================${colors.reset}\n`);
}

/**
 * Moteur de la commande `update` : migration & mise à jour non destructive vers v3.0
 */
export async function updateFramework(targetDirOrOptions = {}, maybeOptions = {}) {
  const options = normalizeTargetOptions(targetDirOrOptions, maybeOptions);
  const dryRun = Boolean(options.dryRun);
  const force = Boolean(options.force);
  const light = Boolean(options.light);
  const currentVersion = getFrameworkVersion();
  const projectRoot = resolveProjectRoot(options.targetDir);

  const agentsDir = path.join(projectRoot, '.agents');
  const skillsDestDir = path.join(agentsDir, 'skills');
  const agentsDestDir = path.join(agentsDir, 'agents');
  const rulesDestDir = path.join(agentsDir, 'rules');
  const geminiMdDest = path.join(agentsDir, 'GEMINI.md');

  const availableSkills = getAvailableSkills();
  const selectedSkills = resolveSkillList(options.skills, availableSkills);

  // 0. Purge des artefacts obsolètes (.agents/cache, anciens hooks, skills retirés, doublon AGENTS.md)
  const purgedArtifacts = purgeObsoleteArtifacts(agentsDir, { dryRun });

  // 1. Déploiement / Resynchronisation des skills (Couche 1 : standard ou --light)
  let skillsInstalled = [];
  let lightSkillsConfig = null;
  if (light) {
    lightSkillsConfig = deploySkillsLight(agentsDir, { dryRun });
    skillsInstalled = selectedSkills;
  } else {
    skillsInstalled = deploySkills(skillsDestDir, selectedSkills, { dryRun, force });
  }

  // 2. Déploiement des 8 sous-agents natifs (Couche 2 : toujours resynchronisés lors d'un update)
  const agentsStatus = deployAgents(agentsDestDir, { dryRun, force: true });

  // 3. Déploiement des règles avec Smart Merge Frontmatter & migration routage v3.0 (Couche 3)
  const rulesStatus = deployRulesWithSmartMerge(rulesDestDir, { dryRun, force });

  // 4. Déploiement des hooks mécaniques (Couche 4)
  const hooksStatus = deployHooks(agentsDir, { dryRun, force });

  // 5. Index maître GEMINI.md
  let geminiStatus = 'preserved';
  const geminiTemplate = path.join(TEMPLATES_DIR, 'GEMINI_INDEX_TEMPLATE.md');
  if (!fs.existsSync(geminiMdDest) || force) {
    if (!dryRun && fs.existsSync(geminiTemplate)) {
      fs.copyFileSync(geminiTemplate, geminiMdDest);
    }
    geminiStatus = fs.existsSync(geminiMdDest) ? 'updated' : 'created';
  } else if (fs.existsSync(geminiMdDest)) {
    try {
      const existingGemini = fs.readFileSync(geminiMdDest, 'utf8');
      if (/Argon|Carbon|gemini-4-hydrogen-xhigh|REPO_MAP|\.agents\/cache|san_cartographer|san_transcriber|\bsan_init\b|\bsan_plan\b|\bsan_build\b|\bsan_verify\b|\bsan_ship\b/i.test(existingGemini)) {
        if (!dryRun && fs.existsSync(geminiTemplate)) {
          fs.copyFileSync(geminiTemplate, geminiMdDest);
        }
        geminiStatus = 'migrated-v4.0';
      }
    } catch {}
  }

  // 6. Gouvernance souveraine AGENTS.md racine
  const agentsContext = generateAgentsContext(projectRoot, {
    skills: selectedSkills,
    dryRun,
    force
  });

  // 6B. Configuration Dual-Harness .agents/models.json (préserve les choix utilisateur)
  const modelsStatus = ensureModelsConfig(projectRoot, { dryRun });

  // 7. opencode.json & plugin .agents/opencode si existant ou si flag --opencode
  const hasOpencodeConfig = fs.existsSync(path.join(projectRoot, 'opencode.json'));
  let opencodeMerge = null;
  if (hasOpencodeConfig || options.opencode) {
    opencodeMerge = mergeOpencodeConfig(projectRoot, { dryRun, modelsConfig: modelsStatus.config });
  }

  // 8. Hygiène Git réversible
  const hygiene = executeGitHygiene(projectRoot, {
    dryRun,
    preserveOpencode: Boolean(options.opencode || hasOpencodeConfig)
  });

  // Bilan récapitulatif
  console.log('');
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`${colors.bold}${colors.brightCyan}  UPGRADE & MIGRATION v${currentVersion} — SAN AI HARNESS${colors.reset}`);
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`  ${colors.bold}Project${colors.reset}       : ${projectRoot}`);
  const hasAgents = fs.existsSync(agentsDir);
  console.log(`  ${colors.bold}Deployment${colors.reset}    : ${hasAgents ? `${colors.green}Detected (.agents/)${colors.reset}` : `${colors.yellow}Missing (no .agents/)${colors.reset}`}`);
  if (light) {
    console.log(`  ${colors.bold}Skills (--light)${colors.reset}: .agents/skills.json (inherits -> ${SKILLS_SRC_DIR})`);
  } else {
    console.log(`  ${colors.bold}Skills synced${colors.reset} : ${skillsInstalled.length}/${availableSkills.length}`);
  }
  console.log(`  ${colors.bold}Workers${colors.reset}       : ${agentsStatus.length} installed (.agents/agents/)`);
  console.log(`  ${colors.bold}Hooks${colors.reset}         : ${hooksStatus.length} files (.agents/hooks.json & scripts/)`);
  if (purgedArtifacts.length > 0) {
    console.log(`  ${colors.bold}Purged legacy${colors.reset} : ${colors.green}${purgedArtifacts.length} obsolete artifact(s) removed${colors.reset}`);
  }
  if (dryRun) {
    console.log(`  ${colors.yellow}${colors.bold}[DRY-RUN]${colors.reset} Simulation mode active — zero bytes written.`);
  }

  console.log('');
  console.log(`${colors.bold}Rules Smart Merge (custom rules preserved):${colors.reset}`);
  for (const r of rulesStatus) {
    const badge = r.status === 'merged-frontmatter'
      ? `${colors.green}[MERGED FRONTMATTER]${colors.reset} (YAML trigger injected, custom body preserved)`
      : r.status === 'preserved'
        ? `${colors.yellow}[PRESERVED]${colors.reset} (valid frontmatter kept)`
        : r.status === 'migrated-v2.1'
          ? `${colors.green}[MIGRATED]${colors.reset} (routing updated to v4.0, custom rules preserved)`
          : `${colors.green}[CREATED]${colors.reset} (instantiated from v${currentVersion} template)`;
    console.log(`  • ${r.file.padEnd(14)} : ${badge}`);
  }

  console.log('');
  console.log(`${colors.bold}Root Governance:${colors.reset}`);
  console.log(`  • ${'AGENTS.md'.padEnd(14)} : ${agentsContext.status === 'preserved' ? `${colors.yellow}[PRESERVED]${colors.reset}` : `${colors.green}[SYNCED]${colors.reset}`}`);
  console.log(`  • ${'GEMINI.md'.padEnd(14)} : ${geminiStatus === 'preserved' ? `${colors.yellow}[PRESERVED]${colors.reset}` : `${colors.green}[SYNCED]${colors.reset}`}`);
  console.log(`  • ${'models.json'.padEnd(14)} : ${colors.green}[${modelsStatus.status.toUpperCase()}]${colors.reset} (compaction: ${modelsStatus.config.compaction.targetTokens} | agy: ${modelsStatus.config.agy.executor} | opencode: ${modelsStatus.config.opencode.executor})`);
  if (opencodeMerge) {
    console.log(`  • ${'opencode.json'.padEnd(14)} : ${colors.green}[${opencodeMerge.status.toUpperCase()}]${colors.reset} (${opencodeMerge.agentsCount ?? 5} agents + san_swarm plugin -> ${opencodeMerge.model})`);
  }

  if (hygiene.backupDir) {
    console.log('');
    console.log(`${colors.bold}Reversible Backup:${colors.reset}`);
    console.log(`  ${colors.green}✔${colors.reset} Legacy third-party configs backed up to: ${hygiene.backupDir}`);
  }

  console.log('');
  console.log(formatWhatsNewTerminal(currentVersion));

  console.log('');
  console.log(`${colors.brightCyan}✔ Upgraded to v${currentVersion}. Run "san-harness doctor" to verify, or "san-harness flow" for the cheat sheet.${colors.reset}`);
  console.log(`${colors.cyan}============================================================${colors.reset}\n`);

  return {
    success: true,
    version: currentVersion,
    light,
    lightSkillsConfig,
    purgedArtifacts,
    projectRoot,
    skillsInstalled,
    agentsStatus,
    rulesStatus,
    hooksStatus,
    agentsContext,
    modelsStatus,
    opencodeMerge,
    hygiene
  };
}

/**
 * Moteur principal d'installation de san_ai_harness (init)
 */
export async function installFramework(options = {}) {
  const targetMode = options.targetMode || 'local';
  const dryRun = Boolean(options.dryRun);
  const force = Boolean(options.force);
  const opencode = Boolean(options.opencode);
  const light = Boolean(options.light);
  const currentVersion = getFrameworkVersion();

  const availableSkills = getAvailableSkills();
  const selectedSkills = resolveSkillList(options.skills, availableSkills);

  if (targetMode === 'global') {
    const targetDirs = [];
    if (options.targetDir) {
      targetDirs.push(path.resolve(options.targetDir));
    } else {
      const defaultCliPlugin = path.join(os.homedir(), '.gemini', 'antigravity-cli', 'plugins', 'san-ai-harness');
      targetDirs.push(defaultCliPlugin);

      const geminiConfigDir = path.join(os.homedir(), '.gemini', 'config');
      if (fs.existsSync(geminiConfigDir)) {
        targetDirs.push(path.join(geminiConfigDir, 'plugins', 'san-ai-harness'));
      }
    }

    const pluginReports = [];
    for (const pDir of targetDirs) {
      const r = packageGlobalPlugin(pDir, { dryRun, force });
      pluginReports.push(r);
    }

    console.log('');
    console.log(`${colors.cyan}============================================================${colors.reset}`);
    console.log(`${colors.bold}${colors.brightCyan}  GLOBAL PLUGIN PACKAGING — SAN AI HARNESS (v${currentVersion})${colors.reset}`);
    console.log(`${colors.cyan}============================================================${colors.reset}`);
    for (const r of pluginReports) {
      console.log(`  ${colors.green}✔${colors.reset} Plugin assembled at: ${r.targetDir}`);
      console.log(`    ↳ Manifest : plugin.json (with assets/logo.svg)`);
      console.log(`    ↳ Workers  : ${r.agentsCount} native agents (.md)`);
      console.log(`    ↳ Skills   : ${r.skillsCount} core workflow skills`);
      console.log(`    ↳ Rules    : ${r.rulesCount} rules with YAML frontmatter`);
      console.log(`    ↳ Hooks    : hooks.json + ${CANONICAL_HOOK_SCRIPTS.length} executable scripts`);
    }
    if (dryRun) {
      console.log(`\n  ${colors.yellow}${colors.bold}[DRY-RUN]${colors.reset} Simulation mode active.`);
    }
    console.log(`${colors.cyan}============================================================${colors.reset}\n`);

    return {
      success: true,
      targetMode: 'global',
      pluginReports
    };
  }

  // Mode Local (.agents/)
  const projectRoot = resolveProjectRoot(options.targetDir);
  const agentsDir = path.join(projectRoot, '.agents');
  const skillsDestDir = path.join(agentsDir, 'skills');
  const agentsDestDir = path.join(agentsDir, 'agents');
  const rulesDestDir = path.join(agentsDir, 'rules');
  const geminiMdDest = path.join(agentsDir, 'GEMINI.md');

  // 0. Purge éventuels résidus v2.x (.agents/cache, anciens hooks/skills)
  const purgedArtifacts = purgeObsoleteArtifacts(agentsDir, { dryRun });

  // 1. Couche 1 : Skills (standard ou mode léger --light via .agents/skills.json)
  let installedSkills = [];
  let lightSkillsConfig = null;
  if (light) {
    lightSkillsConfig = deploySkillsLight(agentsDir, { dryRun });
    installedSkills = selectedSkills;
  } else {
    installedSkills = deploySkills(skillsDestDir, selectedSkills, { dryRun, force });
  }

  // 2. Couche 2 : Sous-agents natifs (8 agents)
  const agentsStatus = deployAgents(agentsDestDir, { dryRun, force });

  // 3. Couche 3 : Règles normatives avec Smart Merge Frontmatter (5 règles)
  const rulesStatus = deployRulesWithSmartMerge(rulesDestDir, { dryRun, force });

  // 4. Couche 4 : Garde-fous mécaniques (hooks.json + 3 scripts)
  const hooksStatus = deployHooks(agentsDir, { dryRun, force });

  // 5. Index maître GEMINI.md
  let geminiStatus = 'preserved';
  const geminiTemplate = path.join(TEMPLATES_DIR, 'GEMINI_INDEX_TEMPLATE.md');
  if (fs.existsSync(geminiMdDest) && !force) {
    geminiStatus = 'preserved';
  } else if (fs.existsSync(geminiTemplate)) {
    if (!dryRun) {
      fs.copyFileSync(geminiTemplate, geminiMdDest);
    }
    geminiStatus = 'created';
  }

  // 6. Gouvernance souveraine AGENTS.md racine
  const agentsContext = generateAgentsContext(projectRoot, {
    skills: selectedSkills,
    dryRun,
    force
  });

  // 6B. Configuration Dual-Harness .agents/models.json
  const modelsStatus = ensureModelsConfig(projectRoot, { dryRun });

  // 7. Hygiène Git réversible
  const hygiene = executeGitHygiene(projectRoot, { dryRun, preserveOpencode: opencode });

  // 8. Couche opencode V2.3 optionnelle (avec plugin san_swarm + vue tableau)
  const opencodeMerge = opencode
    ? mergeOpencodeConfig(projectRoot, { dryRun, modelsConfig: modelsStatus.config })
    : null;
  const opencodeContext = opencode
    ? [agentsContext, opencodeMerge].filter(Boolean)
    : [];

  // Summary
  console.log('');
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`${colors.bold}${colors.brightCyan}  SAN AI HARNESS v${currentVersion} INSTALLED!${colors.reset}`);
  console.log(`${colors.cyan}============================================================${colors.reset}`);
  console.log(`  ${colors.bold}Mode${colors.reset}        : ${light ? 'Light (.agents/ + skills.json inherits)' : 'Local (.agents/)'}`);
  console.log(`  ${colors.bold}Destination${colors.reset} : ${agentsDir}`);
  console.log(`  ${colors.bold}Layer 1${colors.reset}     : ${light ? `${installedSkills.length}/${availableSkills.length} inherited skills (.agents/skills.json)` : `${installedSkills.length}/${availableSkills.length} workflow skills (.agents/skills/)`}`);
  console.log(`  ${colors.bold}Layer 2${colors.reset}     : ${agentsStatus.length} native workers (.agents/agents/)`);
  console.log(`  ${colors.bold}Layer 3${colors.reset}     : ${rulesStatus.length} YAML rules (.agents/rules/)`);
  console.log(`  ${colors.bold}Layer 4${colors.reset}     : ${hooksStatus.length} lifecycle hook files (.agents/hooks.json & scripts/)`);
  if (purgedArtifacts.length > 0) {
    console.log(`  ${colors.bold}Purged${colors.reset}      : ${colors.green}${purgedArtifacts.length} obsolete artifact(s) removed${colors.reset}`);
  }
  if (dryRun) {
    console.log(`  ${colors.yellow}${colors.bold}[DRY-RUN]${colors.reset} Simulation mode active — zero bytes written.`);
  }

  console.log('');
  if (light) {
    console.log(`${colors.bold}Inherited skills via .agents/skills.json (${installedSkills.length}):${colors.reset}`);
    console.log(`  ${colors.green}✔${colors.reset} inherits -> ${colors.cyan}${SKILLS_SRC_DIR}${colors.reset}`);
  } else {
    console.log(`${colors.bold}Installed skills (${installedSkills.length}):${colors.reset}`);
    for (const s of installedSkills) {
      console.log(`  ${colors.green}✔${colors.reset} ${colors.cyan}${s}${colors.reset}`);
    }
  }

  console.log('');
  console.log(`${colors.bold}Rules Smart Merge:${colors.reset}`);
  for (const r of rulesStatus) {
    const badge = r.status === 'preserved'
      ? `${colors.yellow}[PRESERVED]${colors.reset} (valid frontmatter kept)`
      : r.status === 'merged-frontmatter'
        ? `${colors.green}[MERGED FRONTMATTER]${colors.reset} (YAML trigger injected, custom body preserved)`
        : `${colors.green}[CREATED]${colors.reset} (from v${currentVersion} template)`;
    console.log(`  • ${r.file.padEnd(14)} : ${badge}`);
  }
  const geminiBadge = geminiStatus === 'preserved'
    ? `${colors.yellow}[PRESERVED]${colors.reset}`
    : `${colors.green}[CREATED]${colors.reset} (.agents/GEMINI.md)`;
  console.log(`  • ${'GEMINI.md'.padEnd(14)} : ${geminiBadge}`);

  if (agentsContext) {
    const agentsBadge = agentsContext.status === 'preserved'
      ? `${colors.yellow}[PRESERVED]${colors.reset} (custom AGENTS.md kept)`
      : `${colors.green}[CREATED]${colors.reset} (root AGENTS.md)`;
    console.log(`  • ${'AGENTS.md'.padEnd(14)} : ${agentsBadge}`);
  }
  console.log(`  • ${'models.json'.padEnd(14)} : ${colors.green}[${modelsStatus.status.toUpperCase()}]${colors.reset} (compaction: ${modelsStatus.config.compaction.targetTokens} | agy: ${modelsStatus.config.agy.executor} | opencode: ${modelsStatus.config.opencode.executor})`);
  if (opencodeMerge) {
    console.log(`  • ${'opencode.json'.padEnd(14)} : ${colors.green}[${opencodeMerge.status.toUpperCase()}]${colors.reset} (${opencodeMerge.agentsCount ?? 5} agents + san_swarm plugin -> ${opencodeMerge.model})`);
  }

  console.log('');
  console.log(`${colors.bold}Git Isolation:${colors.reset}`);
  if (hygiene.backupDir) {
    console.log(`  ${colors.green}✔${colors.reset} Legacy third-party configs backed up to: ${hygiene.backupDir}`);
  }
  if (hygiene.purgedFiles.length > 0 || hygiene.purgedDirs.length > 0) {
    console.log(`  ${colors.green}✔${colors.reset} Archived legacy configs: ${[...hygiene.purgedFiles, ...hygiene.purgedDirs].join(', ')}`);
  }
  console.log(`  ${colors.green}✔${colors.reset} .agents/ and GEMINI.md isolated via .gitignore${hygiene.isGit ? ' & .git/info/exclude' : ''}`);

  console.log('');
  console.log(`${colors.bold}Next steps (/san_ai 7-verb flow):${colors.reset}`);
  console.log(`  ${colors.brightCyan}1.${colors.reset} ${colors.bold}san-harness doctor${colors.reset}   : Verify all 6 health pillars`);
  console.log(`  ${colors.brightCyan}2.${colors.reset} ${colors.bold}/san_ai init${colors.reset}         : Bootstrap rules, tests & external skills (e.g. impeccable)`);
  console.log(`  ${colors.brightCyan}3.${colors.reset} ${colors.bold}/san_ai sync${colors.reset}         : Map evolving stack, CI/CD, integrations & host CLIs`);
  console.log(`  ${colors.brightCyan}4.${colors.reset} ${colors.bold}/san_ai plan${colors.reset}         : Build Prompt-Roadmap + Visual HTML/SVG Executive Plan`);
  console.log(`  ${colors.brightCyan}5.${colors.reset} ${colors.bold}san-harness flow${colors.reset}     : View all 7 verbs incl. verify, ship & handover PDF`);
  console.log(`${colors.cyan}============================================================${colors.reset}\n`);

  return {
    success: true,
    version: currentVersion,
    light,
    lightSkillsConfig,
    purgedArtifacts,
    targetMode,
    targetDir: agentsDir,
    installedSkills,
    agentsStatus,
    rulesStatus,
    hooksStatus,
    geminiStatus,
    agentsContext,
    modelsStatus,
    hygiene,
    opencodeContext
  };
}

/**
 * Alias programmatique compatible (targetDir, options) pour installFramework.
 */
export async function initProject(targetDir, options = {}) {
  return installFramework({ ...(options || {}), targetDir });
}
