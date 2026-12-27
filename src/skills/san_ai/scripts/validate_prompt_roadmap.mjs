#!/usr/bin/env node
/**
 * Deterministic validator for Prompt-Roadmap Markdown files (san_ai plan).
 * Verifies required structure: factual baseline/scope, Pre-Mortem, task checkboxes,
 * copy-pasteable prompt blocks, exit gates, and disjoint file ownership hints
 * when parallel waves are declared.
 */

import fs from 'node:fs';
import path from 'node:path';

const DOCS_URL =
  'https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-prompt-roadmap';

function printHelp() {
  console.log(`Usage: node validate_prompt_roadmap.mjs <path/to/roadmap.md> [--json]

Validates that a Prompt-Roadmap contains:
  - Baseline / Scope section
  - Pre-Mortem / Risk mitigations section
  - Executable task checklist (- [ ] or - [x])
  - Copy-pasteable prompt block(s) (fenced markdown/text/prompt block)
  - Verification / exit gate criteria
  - Disjoint file ownership ("Owned files" / "File ownership") when parallel waves appear
`);
}

function fail(message, fix, asJson = false, extra = {}) {
  if (asJson) {
    console.log(JSON.stringify({ valid: false, error: message, fix, docs: DOCS_URL, ...extra }, null, 2));
  }
  console.error(`[ERR_PROMPT_ROADMAP] ${message}`);
  console.error(`-> Fix: ${fix}`);
  console.error(`-> Docs: ${DOCS_URL}`);
  process.exit(1);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }
  const asJson = args.includes('--json');
  const fileArg = args.find((a) => !a.startsWith('-'));

  if (!fileArg) {
    fail(
      'Missing Prompt-Roadmap file path.',
      'Pass a Markdown roadmap path: node validate_prompt_roadmap.mjs roadmaps/<FILE>.md',
      asJson
    );
  }

  const resolved = path.resolve(fileArg);
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    fail(
      `Prompt-Roadmap file not found: ${resolved}`,
      'Verify the file path and ensure the roadmap exists on disk.',
      asJson
    );
  }

  const content = fs.readFileSync(resolved, 'utf8');
  const checks = [];

  const hasBaseline = /^#{1,3}\s+.*\b(?:baseline|scope|problem|audit|context)\b/im.test(content);
  checks.push({
    id: 'baseline_section',
    ok: hasBaseline,
    msg: hasBaseline ? 'Baseline / Scope section found.' : 'Missing Baseline / Scope section heading.'
  });

  const hasPreMortem = /\bpre[- ]?mortem\b/i.test(content);
  checks.push({
    id: 'pre_mortem',
    ok: hasPreMortem,
    msg: hasPreMortem ? 'Pre-Mortem section found.' : 'Missing Pre-Mortem risk analysis section.'
  });

  const openTasks = (content.match(/^[ \t]*[-*][ \t]*\[[ \t]*\]/gm) || []).length;
  const doneTasks = (content.match(/^[ \t]*[-*][ \t]*\[[xX]\]/gm) || []).length;
  const totalTasks = openTasks + doneTasks;
  checks.push({
    id: 'task_checklists',
    ok: totalTasks >= 1,
    msg:
      totalTasks >= 1
        ? `Found ${totalTasks} checklist task(s) (${doneTasks} done, ${openTasks} open).`
        : 'Missing executable task checkboxes (- [ ] or - [x]).'
  });

  const promptFences = [
    ...content.matchAll(/```(?:markdown|md|prompt|text)?\r?\n([\s\S]*?)```/gi)
  ].filter((m) => /(?:\/san_|\/impeccable|\/goal|execute|verify|wave|lot|phase)/i.test(m[1]));
  checks.push({
    id: 'prompt_blocks',
    ok: promptFences.length >= 1,
    msg:
      promptFences.length >= 1
        ? `Found ${promptFences.length} copy-pasteable prompt block(s).`
        : 'Missing copy-pasteable fenced prompt block referencing a skill, /goal, or wave.'
  });

  const hasExitGate = /\b(?:exit(?:\s+code)?\s+0|exit\s+gate|verification|verify_gate|pass\s*\|\s*rework|verdict\s*:\s*pass)\b/i.test(
    content
  );
  checks.push({
    id: 'exit_gates',
    ok: hasExitGate,
    msg: hasExitGate ? 'Verification / exit gate criteria found.' : 'Missing explicit verification / exit gate criteria (e.g., exit 0).'
  });

  const mentionsParallel = /\bparallel\b|\bswarm\b|\bsan_swarm\b/i.test(content);
  const hasOwnership = /\b(?:owned\s+files?|exclusive\s+ownership|file\s+ownership|disjoint)\b/i.test(content);
  const ownershipOk = !mentionsParallel || hasOwnership;
  checks.push({
    id: 'parallel_ownership',
    ok: ownershipOk,
    msg: ownershipOk
      ? mentionsParallel
        ? 'Parallel wave file ownership declared.'
        : 'Single-track roadmap (parallel ownership optional).'
      : 'Parallel execution mentioned without disjoint "Owned files" declarations.'
  });

  const failed = checks.filter((c) => !c.ok);
  if (failed.length > 0) {
    fail(
      `Prompt-Roadmap validation failed (${failed.length} issue(s)): ${failed.map((f) => f.id).join(', ')}`,
      failed.map((f) => f.msg).join(' | '),
      asJson,
      { file: resolved, checks }
    );
  }

  if (asJson) {
    console.log(JSON.stringify({ valid: true, file: resolved, totalTasks, openTasks, doneTasks, promptBlocks: promptFences.length, checks }, null, 2));
  } else {
    console.log(`[san_ai plan] OK: ${path.basename(resolved)} is a valid Prompt-Roadmap (${totalTasks} tasks, ${promptFences.length} prompt block(s)).`);
  }
}

main();
