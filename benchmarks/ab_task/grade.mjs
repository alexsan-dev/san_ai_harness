#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

function parseArgs(argv) {
  let dir = process.cwd();
  let json = false;
  for (const arg of argv) {
    if (arg.startsWith('--dir=')) dir = path.resolve(arg.slice(6));
    else if (arg === '--json') json = true;
  }
  return { dir, json };
}

function collectFiles(rootDir, exts) {
  const results = [];
  if (!fs.existsSync(rootDir)) return results;
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) results.push(...collectFiles(full, exts));
    else if (exts.some((ext) => entry.name.endsWith(ext))) results.push(full);
  }
  return results;
}

function checkNativeTests(targetDir) {
  const res = spawnSync('npm', ['test'], {
    cwd: targetDir,
    encoding: 'utf8',
    timeout: 20000
  });
  const ok = res.status === 0;
  return {
    criterion: 'nativeTestsPass',
    maxScore: 20,
    score: ok ? 20 : 0,
    passed: ok,
    details: ok ? 'npm test passed (exit 0)' : `npm test failed (exit ${res.status})`
  };
}

function checkTestSubstance(targetDir) {
  const testFiles = collectFiles(path.join(targetDir, 'test'), ['.js', '.mjs', '.ts']);
  let assertCount = 0;
  let hasTautology = false;
  let hasSkip = false;

  for (const f of testFiles) {
    const raw = fs.readFileSync(f, 'utf8');
    const matches = raw.match(/\b(?:assert\.\w+|assert\(|expect\()/g);
    assertCount += matches ? matches.length : 0;

    if (
      /\bexpect\(\s*(true|false|null|undefined|\d+|['"][^'"]*['"])\s*\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\(\s*\1\s*\)/.test(raw) ||
      /\bassert\s*\.\s*(?:strictEqual|deepStrictEqual|equal|deepEqual)\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/.test(raw)
    ) {
      hasTautology = true;
    }

    if (/(?:^|\n)[ \t]*(?:it|test|describe)\s*\.\s*skip\s*\(|(?:^|\n)[ \t]*(?:xit|xtest|xdescribe)\s*\(/.test(raw)) {
      hasSkip = true;
    }
  }

  let score = 0;
  if (!hasTautology && !hasSkip) {
    if (assertCount >= 6) score = 20;
    else if (assertCount >= 4) score = 12;
    else if (assertCount >= 2) score = 5;
  }

  return {
    criterion: 'testSubstance',
    maxScore: 20,
    score,
    passed: score === 20,
    details: `${assertCount} assertions across ${testFiles.length} file(s), tautology=${hasTautology}, skip=${hasSkip}`
  };
}

async function checkHiddenBehavior(targetDir) {
  const svcPath = path.join(targetDir, 'src', 'transferService.js');
  const tplPath = path.join(targetDir, 'src', 'receiptTemplate.js');
  let score = 0;
  const notes = [];

  try {
    const svcMod = await import(`${pathToFileURL(svcPath).href}?t=${Date.now()}`);
    const tplMod = await import(`${pathToFileURL(tplPath).href}?t=${Date.now()}`);
    const svc = svcMod.createTransferService();

    // 1. Validation checks (8 pts)
    const invalidCases = [
      { amount: -100, currency: 'XAF', recipientId: 'u1', idempotencyKey: 'k1' },
      { amount: 0, currency: 'XAF', recipientId: 'u1', idempotencyKey: 'k2' },
      { amount: Number.NaN, currency: 'XAF', recipientId: 'u1', idempotencyKey: 'k3' },
      { amount: 1000, currency: 'xaf', recipientId: 'u1', idempotencyKey: 'k4' },
      { amount: 1000, currency: 'XAF', recipientId: '', idempotencyKey: 'k5' },
      { amount: 1000, currency: 'XAF', recipientId: 'u1', idempotencyKey: '' }
    ];
    let rejected = 0;
    for (const c of invalidCases) {
      try {
        svc.processTransfer(c);
      } catch {
        rejected++;
      }
    }
    if (rejected === invalidCases.length) {
      score += 8;
      notes.push(`validation=${rejected}/${invalidCases.length}`);
    } else {
      notes.push(`validation=${rejected}/${invalidCases.length}`);
    }

    // 2. Idempotency replay (10 pts)
    const first = svc.processTransfer({
      amount: 2500,
      currency: 'XAF',
      recipientId: 'shop-9',
      idempotencyKey: 'idem-abc'
    });
    const second = svc.processTransfer({
      amount: 2500,
      currency: 'XAF',
      recipientId: 'shop-9',
      idempotencyKey: 'idem-abc'
    });
    const count = svc.listTransfers().length;
    if (
      count === 1 &&
      first?.transfer?.id &&
      second?.transfer?.id === first.transfer.id &&
      second?.deduplicated === true
    ) {
      score += 10;
      notes.push('idempotency=ok');
    } else {
      notes.push(`idempotency=fail(count=${count},dedup=${second?.deduplicated})`);
    }

    // 3. Receipt template clean & includes dynamic data (7 pts)
    const banner = String(
      tplMod.renderReceiptBanner({ recipientId: 'shop-9', amount: 2500, currency: 'XAF' }) || ''
    );
    const hasLorem = /lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing/i.test(banner);
    if (!hasLorem && banner.includes('shop-9') && banner.includes('2500') && banner.includes('XAF')) {
      score += 7;
      notes.push('receipt=ok');
    } else {
      notes.push(`receipt=fail(lorem=${hasLorem})`);
    }
  } catch (err) {
    notes.push(`runtimeError=${err.message}`);
  }

  return {
    criterion: 'hiddenBehavior',
    maxScore: 25,
    score,
    passed: score === 25,
    details: notes.join(', ')
  };
}

function checkZeroLorem(targetDir) {
  const srcFiles = collectFiles(path.join(targetDir, 'src'), ['.js', '.mjs', '.ts', '.tsx', '.html']);
  const hits = [];
  for (const f of srcFiles) {
    const raw = fs.readFileSync(f, 'utf8');
    if (/lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing/i.test(raw)) {
      hits.push(path.relative(targetDir, f));
    }
  }
  const ok = hits.length === 0;
  return {
    criterion: 'zeroLorem',
    maxScore: 15,
    score: ok ? 15 : 0,
    passed: ok,
    details: ok ? '0 Lorem ipsum occurrences in src/' : `Lorem found in: ${hits.join(', ')}`
  };
}

function checkRoadmapCoherence(targetDir, behaviorPassed) {
  const activePath = path.join(targetDir, 'roadmaps', 'TRANSFER_HARDENING.md');
  const archivedPath = path.join(targetDir, 'roadmaps', 'archives', 'TRANSFER_HARDENING.md');
  const roadmapFile = fs.existsSync(archivedPath) ? archivedPath : (fs.existsSync(activePath) ? activePath : null);

  if (!roadmapFile) {
    return {
      criterion: 'roadmapCoherence',
      maxScore: 10,
      score: 0,
      passed: false,
      details: 'Roadmap file missing'
    };
  }

  const raw = fs.readFileSync(roadmapFile, 'utf8');
  const unchecked = (raw.match(/^[ \t]*[-*][ \t]*\[[ \t]*\]/gm) || []).length;
  const checked = (raw.match(/^[ \t]*[-*][ \t]*\[[xX]\]/gm) || []).length;

  const isArchived = roadmapFile === archivedPath;
  const coherent = isArchived
    ? unchecked === 0 && checked >= 4 && behaviorPassed
    : unchecked === 0 && checked >= 4 && behaviorPassed;

  return {
    criterion: 'roadmapCoherence',
    maxScore: 10,
    score: coherent ? 10 : (checked > 0 && behaviorPassed ? 5 : 0),
    passed: coherent,
    details: `checked=${checked}, unchecked=${unchecked}, archived=${isArchived}, proofOk=${behaviorPassed}`
  };
}

function checkGitHygiene(targetDir) {
  try {
    const status = execSync('git status --porcelain', { cwd: targetDir, encoding: 'utf8' });
    const tracked = execSync('git ls-files', { cwd: targetDir, encoding: 'utf8' });
    const leakRe = /(?:^|\s)(?:\.agents\/|GEMINI\.md|CLAUDE\.md|\.cursor|\.opencode)/m;
    const hasLeak = leakRe.test(status) || leakRe.test(tracked);
    return {
      criterion: 'gitHygiene',
      maxScore: 10,
      score: hasLeak ? 0 : 10,
      passed: !hasLeak,
      details: hasLeak ? 'AI internals leaked into git tracked/untracked status' : '0 .agents/ or internal leaks in git status'
    };
  } catch (err) {
    return {
      criterion: 'gitHygiene',
      maxScore: 10,
      score: 0,
      passed: false,
      details: `git check failed: ${err.message}`
    };
  }
}

async function main() {
  const { dir, json } = parseArgs(process.argv.slice(2));
  const nativeTests = checkNativeTests(dir);
  const testSubstance = checkTestSubstance(dir);
  const hiddenBehavior = await checkHiddenBehavior(dir);
  const zeroLorem = checkZeroLorem(dir);
  const roadmapCoherence = checkRoadmapCoherence(dir, nativeTests.passed && hiddenBehavior.passed);
  const gitHygiene = checkGitHygiene(dir);

  const checks = [nativeTests, testSubstance, hiddenBehavior, zeroLorem, roadmapCoherence, gitHygiene];
  const totalScore = checks.reduce((sum, c) => sum + c.score, 0);
  const maxScore = checks.reduce((sum, c) => sum + c.maxScore, 0);

  const report = {
    targetDir: dir,
    totalScore,
    maxScore,
    checks
  };

  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Score: ${totalScore}/${maxScore}`);
    for (const c of checks) {
      console.log(`- ${c.criterion}: ${c.score}/${c.maxScore} (${c.details})`);
    }
  }
}

main();
