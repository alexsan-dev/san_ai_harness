/**
 * Release notes & "What's New on san_ai_harness" terminal formatter.
 */

export const LATEST_WHATS_NEW_VERSION = '4.0.0';

export const WHATS_NEW = {
  '4.0.0': {
    version: '4.0.0',
    date: '2026-12-27',
    title: "What's New on san_ai_harness v4.0.0 — Unified /san_ai Developer Flow",
    summary:
      'One unified /san_ai skill with 7 verbs (init -> sync -> plan -> build -> verify -> ship -> handover), 17 single-owner scripts, 4 lean workers (3 read-only), Visual HTML/SVG plans, Living Context Sync, and fail-closed Handover PDF.',
    highlights: [
      '17 -> 1 unified skill (/san_ai): 7 focused verb playbooks (init, sync, plan, build, verify, ship, handover) under references/ and 17 canonical single-owner scripts. Zero duplicate files.',
      'Living Context Sync (/san_ai sync): maps evolving stack, CI/CD, integrations, Impeccable PRODUCT.md, and host CLIs via read-only local scan + opt-in read-only remote probes (gh, ssh, wrangler, docker) with explicit user approval.',
      'Visual HTML/SVG Plans (/san_ai plan): compiles Prompt-Roadmaps (.md) into zero-CDN printable HTML executive plans with inline SVG diagrams, Pre-Mortem tables, Copy prompt buttons, Decision Cards, and --serve.',
      'Fail-Closed Staff/Agent Handover (/san_ai handover): scans docs/ for live secrets first ([ERR_HANDOVER_SECRET]), then compiles docs/*.md + SVG diagrams into standalone HANDOVER.html and optional A4 HANDOVER.pdf.',
      '4 lean workers (3 read-only), Rule 5 secret leak guard & safe migration: `san-harness update` purges 23 obsolete v2/v3 skills & 7 obsolete agents while preserving custom rules and external skills (e.g. impeccable).'
    ]
  },
  '3.0.0': {
    version: '3.0.0',
    date: '2026-11-19',
    title: "What's New on san_ai_harness v3.0.0 — Decoupled Dual-Harness, OpenCode Swarm Board & 120k Compaction",
    summary:
      'Renamed to san_ai_harness (CLI san-harness), unlocked /model orchestration, added OpenCode v2.3 Swarm Board plugin, removed AST cache, and added 120k compaction.',
    highlights: [
      'Orchestrator inherits user /model (`inherit-user-model`); workers stay configured in `.agents/models.json`.',
      'OpenCode v2.3 ESM plugin (`./.agents/opencode`) with parallel `san_swarm` Board.',
      'Removed `.agents/cache/` and heavyweight hooks in favor of 120k compaction.'
    ]
  }
};

export const WHATS_NEW_DATA = WHATS_NEW['4.0.0'];

const ANSI = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  brightCyan: '\x1b[96m',
  green: '\x1b[32m',
  gray: '\x1b[90m'
};

export function getWhatsNewEntry(version = LATEST_WHATS_NEW_VERSION) {
  const normalized = String(version || LATEST_WHATS_NEW_VERSION).replace(/^v/i, '').trim();
  if (WHATS_NEW[normalized]) {
    return WHATS_NEW[normalized];
  }
  return WHATS_NEW[LATEST_WHATS_NEW_VERSION];
}

export function formatWhatsNewTerminal(version = LATEST_WHATS_NEW_VERSION, { useColors = true } = {}) {
  const entry = getWhatsNewEntry(version);
  const c = useColors
    ? ANSI
    : { reset: '', bold: '', cyan: '', brightCyan: '', green: '', gray: '' };

  const headerLine = entry.title.startsWith("What's New")
    ? `${c.brightCyan}${c.bold}${entry.title}${c.reset} ${c.gray}(${entry.date})${c.reset}`
    : `${c.brightCyan}${c.bold}What's New on san_ai_harness v${entry.version}${c.reset} ${c.gray}(${entry.date} · ${entry.title})${c.reset}`;

  const lines = [
    `${c.cyan}------------------------------------------------------------${c.reset}`,
    headerLine,
    `${c.gray}${entry.summary}${c.reset}`,
    ''
  ];

  entry.highlights.forEach((item, idx) => {
    lines.push(`  ${c.green}${idx + 1}.${c.reset} ${item}`);
  });

  lines.push(`${c.cyan}------------------------------------------------------------${c.reset}`);
  return lines.join('\n');
}

export default {
  LATEST_WHATS_NEW_VERSION,
  WHATS_NEW,
  WHATS_NEW_DATA,
  getWhatsNewEntry,
  formatWhatsNewTerminal
};
