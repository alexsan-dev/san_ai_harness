#!/usr/bin/env node
/**
 * Strictly read-only local context & probe scanner for /san_ai init|sync|handover.
 * Never executes remote commands, never writes files, and never reads secret values.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

function printHelp() {
  console.log(`Usage: node detect_context_probes.mjs [--dir=<path>] [--json]

Strictly read-only scanner that maps:
  - Stack, runtime, database, CI/CD, container & deploy manifests
  - Impeccable & .agents/ governance artifacts
  - Installed external companion skills (non-san_*)
  - Available host CLIs (gh, ssh, wrangler, cloudflared, docker, kubectl, flyctl, vercel)
  - Proposed opt-in read-only remote probes requiring explicit user approval
`);
}

function hasCommand(cmd) {
  const res = spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], {
    stdio: ['ignore', 'pipe', 'ignore'],
    encoding: 'utf8'
  });
  return res.status === 0 && Boolean((res.stdout || '').trim());
}

function safeReadJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function existsAny(root, relPaths) {
  return relPaths.filter((p) => fs.existsSync(path.join(root, p)));
}

function listFiles(dir, predicate = () => true) {
  if (!fs.existsSync(dir)) return [];
  try {
    return fs.readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isFile() && predicate(e.name))
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

function detectExternalSkills(root) {
  const found = new Set();
  const dirs = [
    path.join(root, '.agents', 'skills'),
    path.join(os.homedir(), '.gemini', 'config', 'skills'),
    path.join(os.homedir(), '.config', 'opencode', 'skills')
  ];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    try {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if ((!entry.isDirectory() && !entry.isSymbolicLink()) || entry.name.startsWith('san_')) continue;
        if (fs.existsSync(path.join(dir, entry.name, 'SKILL.md'))) {
          found.add(entry.name);
        }
      }
    } catch {}
  }
  return [...found].sort();
}

function detectStack(root) {
  const manifests = existsAny(root, [
    'package.json',
    'composer.json',
    'pyproject.toml',
    'requirements.txt',
    'go.mod',
    'Cargo.toml',
    'Gemfile'
  ]);
  const frameworks = new Set();
  const databases = new Set();
  const testCommands = [];

  const pkg = safeReadJson(path.join(root, 'package.json'));
  if (pkg) {
    const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
    if (deps.next) frameworks.add('Next.js');
    if (deps.react) frameworks.add('React');
    if (deps.vue) frameworks.add('Vue');
    if (deps.svelte) frameworks.add('Svelte');
    if (deps.express) frameworks.add('Express');
    if (deps.fastify) frameworks.add('Fastify');
    if (deps['@nestjs/core']) frameworks.add('NestJS');
    if (deps.prisma || deps['@prisma/client']) databases.add('Prisma');
    if (deps.pg || deps.postgres) databases.add('PostgreSQL');
    if (deps.mysql2) databases.add('MySQL');
    if (deps.mongodb || deps.mongoose) databases.add('MongoDB');
    if (deps.redis || deps.ioredis) databases.add('Redis');
    if (pkg.scripts?.test) testCommands.push('npm test');
    if (pkg.scripts?.typecheck) testCommands.push('npm run typecheck');
    if (pkg.scripts?.lint) testCommands.push('npm run lint');
    if (pkg.scripts?.build) testCommands.push('npm run build');
  }

  const composer = safeReadJson(path.join(root, 'composer.json'));
  if (composer) {
    const req = { ...(composer.require || {}), ...(composer['require-dev'] || {}) };
    if (req['laravel/framework']) frameworks.add('Laravel');
    if (req['inertiajs/inertia-laravel']) frameworks.add('Inertia.js');
    if (req['pestphp/pest']) testCommands.push('./vendor/bin/pest');
    else if (req['phpunit/phpunit']) testCommands.push('./vendor/bin/phpunit');
    else if (composer.scripts?.test) testCommands.push('composer test');
  }

  if (fs.existsSync(path.join(root, 'pyproject.toml')) || fs.existsSync(path.join(root, 'requirements.txt'))) {
    testCommands.push('pytest');
  }
  if (fs.existsSync(path.join(root, 'go.mod'))) {
    testCommands.push('go test ./...');
  }
  if (fs.existsSync(path.join(root, 'Cargo.toml'))) {
    testCommands.push('cargo test');
  }
  if (fs.existsSync(path.join(root, 'prisma'))) databases.add('Prisma');
  if (fs.existsSync(path.join(root, 'supabase'))) databases.add('Supabase');

  return {
    manifests,
    frameworks: [...frameworks].sort(),
    databases: [...databases].sort(),
    testCommands: [...new Set(testCommands)]
  };
}

function detectDeployAndInfra(root) {
  const workflows = listFiles(path.join(root, '.github', 'workflows'), (n) => /\.ya?ml$/i.test(n));
  const containers = existsAny(root, [
    'Dockerfile',
    'docker-compose.yml',
    'docker-compose.yaml',
    'compose.yml',
    'compose.yaml'
  ]);
  const platforms = existsAny(root, [
    'wrangler.toml',
    'wrangler.json',
    'wrangler.jsonc',
    'vercel.json',
    'netlify.toml',
    'fly.toml',
    'render.yaml',
    'railway.json'
  ]);
  const nginx = listFiles(root, (n) => /nginx.*\.conf$/i.test(n));
  const scriptsDeploy = listFiles(path.join(root, 'scripts'), (n) => /deploy|release|backup|health/i.test(n));
  return { workflows, containers, platforms, nginx, scriptsDeploy };
}

function detectHostClis() {
  const names = ['gh', 'ssh', 'wrangler', 'cloudflared', 'docker', 'kubectl', 'flyctl', 'vercel'];
  const out = {};
  for (const name of names) {
    out[name] = hasCommand(name);
  }
  return out;
}

function buildOptInRemoteProbes(clis, infra) {
  const probes = [];
  if (clis.gh) {
    probes.push({
      tool: 'gh',
      purpose: 'Inspect GitHub repository metadata, topics, and latest release/workflow runs (read-only)',
      command: 'gh repo view --json name,description,repositoryTopics,latestRelease,defaultBranchRef && gh run list --limit 5',
      requiresConsent: true
    });
  }
  if (clis.wrangler && infra.platforms.some((p) => p.startsWith('wrangler.'))) {
    probes.push({
      tool: 'wrangler',
      purpose: 'Inspect Cloudflare Pages/Workers deployment metadata (read-only)',
      command: 'wrangler whoami && wrangler deployments list',
      requiresConsent: true
    });
  }
  if (clis.cloudflared) {
    probes.push({
      tool: 'cloudflared',
      purpose: 'List configured Cloudflare tunnels (read-only)',
      command: 'cloudflared tunnel list',
      requiresConsent: true
    });
  }
  if (clis.docker && infra.containers.length > 0) {
    probes.push({
      tool: 'docker',
      purpose: 'Inspect running local container topology (read-only)',
      command: 'docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Status}}"',
      requiresConsent: true
    });
  }
  if (clis.ssh) {
    probes.push({
      tool: 'ssh',
      purpose: 'Check production service status, disk usage, and active ports (read-only; user supplies host alias)',
      command: 'ssh <user>@<host> "uname -a && df -h / && ls -la <app_dir>"',
      requiresConsent: true
    });
  }
  if (clis.flyctl && infra.platforms.includes('fly.toml')) {
    probes.push({
      tool: 'flyctl',
      purpose: 'Inspect Fly.io app status and regions (read-only)',
      command: 'flyctl status',
      requiresConsent: true
    });
  }
  if (clis.vercel && infra.platforms.includes('vercel.json')) {
    probes.push({
      tool: 'vercel',
      purpose: 'Inspect recent Vercel deployments (read-only)',
      command: 'vercel ls',
      requiresConsent: true
    });
  }
  return probes;
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }
  const asJson = args.includes('--json');
  const dirArg = args.find((a) => a.startsWith('--dir='));
  const root = path.resolve(dirArg ? dirArg.slice('--dir='.length) : process.cwd());

  const stack = detectStack(root);
  const infra = detectDeployAndInfra(root);
  const impeccable = {
    productMd: fs.existsSync(path.join(root, 'PRODUCT.md')),
    designMd: fs.existsSync(path.join(root, 'DESIGN.md')),
    designJson: fs.existsSync(path.join(root, '.impeccable', 'design.json')),
    surfaces: listFiles(path.join(root, '.impeccable', 'surfaces'), (n) => n.endsWith('.md'))
  };
  const agentRules = listFiles(path.join(root, '.agents', 'rules'), (n) => n.endsWith('.md'));
  const externalSkills = detectExternalSkills(root);
  const hostClis = detectHostClis();
  const optInRemoteProbes = buildOptInRemoteProbes(hostClis, infra);

  const report = {
    root,
    mode: 'read-only-local-scan',
    remoteExecuted: false,
    stack,
    infra,
    impeccable,
    agentRules,
    externalSkills,
    docsFiles: listFiles(path.join(root, 'docs'), (n) => n.endsWith('.md')),
    docsDiagrams: listFiles(path.join(root, 'docs', 'diagrams'), (n) => n.endsWith('.svg')),
    hostClis,
    optInRemoteProbes
  };

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(`=== [san_ai] Local Context & Probe Scan (${path.basename(root)}) ===`);
  console.log(`Manifests      : ${stack.manifests.join(', ') || 'none'}`);
  console.log(`Frameworks     : ${stack.frameworks.join(', ') || 'none detected'}`);
  console.log(`Databases      : ${stack.databases.join(', ') || 'none detected'}`);
  console.log(`Test commands  : ${stack.testCommands.join(' | ') || 'none detected'}`);
  console.log(`CI workflows   : ${infra.workflows.join(', ') || 'none'}`);
  console.log(`Deploy/Infra   : ${[...infra.containers, ...infra.platforms, ...infra.nginx].join(', ') || 'none'}`);
  console.log(`Impeccable     : PRODUCT=${impeccable.productMd} DESIGN=${impeccable.designMd} surfaces=${impeccable.surfaces.length}`);
  console.log(`External skills: ${externalSkills.join(', ') || 'none'}`);
  console.log(`Host CLIs      : ${Object.entries(hostClis).filter(([, ok]) => ok).map(([k]) => k).join(', ') || 'none'}`);
  console.log(`Opt-in probes  : ${optInRemoteProbes.length} available (NONE executed automatically; ask user first).`);
}

main();
