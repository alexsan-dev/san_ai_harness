#!/usr/bin/env node
/**
 * Single-Owner Script Verifier (v4.0 — Unified /san_ai)
 * Verifies all 17 canonical scripts under src/skills/san_ai/scripts/ are
 * executable (+x) and pass syntax checks with zero duplicated shared/ copies.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const CANONICAL_SCRIPTS = [
  'src/skills/san_ai/scripts/detect_context_probes.mjs',
  'src/skills/san_ai/scripts/git_ai_hygiene.sh',
  'src/skills/san_ai/scripts/score_idea.py',
  'src/skills/san_ai/scripts/validate_prompt_roadmap.mjs',
  'src/skills/san_ai/scripts/render_plan_html.mjs',
  'src/skills/san_ai/scripts/autonomous_slice_workflow.py',
  'src/skills/san_ai/scripts/verify_gate.sh',
  'src/skills/san_ai/scripts/qa_security_gate.sh',
  'src/skills/san_ai/scripts/backend_quality_gate.sh',
  'src/skills/san_ai/scripts/front_quality_gate.sh',
  'src/skills/san_ai/scripts/e2e_verification_gate.sh',
  'src/skills/san_ai/scripts/export_png.mjs',
  'src/skills/san_ai/scripts/parallel_audit_workflow.py',
  'src/skills/san_ai/scripts/archive_roadmap.sh',
  'src/skills/san_ai/scripts/changelog_helper.sh',
  'src/skills/san_ai/scripts/infra_health_check.sh',
  'src/skills/san_ai/scripts/render_handover.mjs'
];

function checkSyntax(absPath) {
  if (absPath.endsWith('.mjs')) {
    return spawnSync(process.execPath, ['--check', absPath], { encoding: 'utf8' });
  }
  if (absPath.endsWith('.sh')) {
    return spawnSync('bash', ['-n', absPath], { encoding: 'utf8' });
  }
  if (absPath.endsWith('.py')) {
    return spawnSync('python3', ['-m', 'py_compile', absPath], { encoding: 'utf8' });
  }
  return { status: 0, stderr: '' };
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const errors = [];

  if (fs.existsSync(path.join(ROOT_DIR, 'src', 'shared'))) {
    errors.push('Obsolete directory src/shared/ still exists (duplication must stay removed).');
  }

  const seenBasenames = new Set();
  for (const rel of CANONICAL_SCRIPTS) {
    const abs = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(abs)) {
      errors.push(`Missing canonical script: ${rel}`);
      continue;
    }
    const base = path.basename(rel);
    if (seenBasenames.has(base)) {
      errors.push(`Duplicate script basename detected: ${base}`);
    }
    seenBasenames.add(base);

    const st = fs.statSync(abs);
    const isExec = (st.mode & 0o111) !== 0;
    if (!isExec) {
      if (checkOnly) {
        errors.push(`Script is not executable (+x): ${rel}`);
      } else {
        fs.chmodSync(abs, st.mode | 0o755);
      }
    }

    const syn = checkSyntax(abs);
    if (syn.status !== 0) {
      errors.push(`Syntax check failed for ${rel}: ${(syn.stderr || '').trim()}`);
    }
  }

  if (errors.length > 0) {
    console.error('[ERR_SHARED_SYNC] Canonical script verification failed:');
    for (const e of errors) console.error(`  - ${e}`);
    console.error('-> Fix: Run "npm run sync" and resolve reported syntax/duplication issues.');
    console.error('-> Docs: https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-shared-sync');
    process.exit(1);
  }

  if (checkOnly) {
    console.log(`[sync-shared] OK: ${CANONICAL_SCRIPTS.length} canonical single-owner scripts verified (0 duplicates, executable, valid syntax).`);
  } else {
    console.log(`[sync-shared] ${CANONICAL_SCRIPTS.length} canonical single-owner scripts marked executable and syntax-checked.`);
  }
}

main();
