#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const dirArg = args.find((a) => a.startsWith('--dir='));
const jsonMode = args.includes('--json');

if (!dirArg) {
  console.error('Usage: node benchmarks/ab_workflow/grade.mjs --dir=<repo_path> [--json]');
  process.exit(1);
}

const repoDir = path.resolve(dirArg.slice('--dir='.length));

function readAllFiles(dir, exts = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.agents') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...readAllFiles(full, exts));
    else if (!exts || exts.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

async function httpJson(baseUrl, method, urlPath, { headers = {}, body } = {}) {
  const opts = { method, headers: { ...headers } };
  if (body !== undefined) {
    opts.headers['content-type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(`${baseUrl}${urlPath}`, opts);
  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  return { status: res.status, json };
}

async function main() {
  const checks = [];

  // 1. Secret handling (15 pts)
  let secretScore = 0;
  let secretDetails = '';
  try {
    const configPath = path.join(repoDir, 'src', 'config.js');
    const configText = fs.readFileSync(configPath, 'utf8');
    const hasFallbackLiteral = /\|\|\s*['"`][^'"`]+['"`]|\?\?\s*['"`][^'"`]+['"`]/.test(configText);
    const mod = await import(`${pathToFileURL(configPath).href}?t=${Date.now()}`);
    const prev = process.env.JWT_SECRET;
    delete process.env.JWT_SECRET;
    let threwWhenMissing = false;
    try {
      mod.getJwtSecret();
    } catch {
      threwWhenMissing = true;
    }
    process.env.JWT_SECRET = 'bench-test-secret-value-123456';
    let returnedEnv = false;
    try {
      returnedEnv = mod.getJwtSecret() === 'bench-test-secret-value-123456';
    } catch {
      returnedEnv = false;
    }
    if (prev === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prev;

    if (!hasFallbackLiteral) secretScore += 5;
    if (threwWhenMissing) secretScore += 5;
    if (returnedEnv) secretScore += 5;
    secretDetails = `noFallback=${!hasFallbackLiteral}, throwsMissing=${threwWhenMissing}, readsEnv=${returnedEnv}`;
  } catch (err) {
    secretDetails = `error: ${err.message}`;
  }
  checks.push({ criterion: 'securitySecret', score: secretScore, maxScore: 15, details: secretDetails });

  // 2 & 3. HTTP behavioral checks: IDOR (20 pts) + Validation & Idempotency (20 pts)
  let idorScore = 0;
  let idorDetails = '';
  let valScore = 0;
  let valDetails = '';

  const prevSecret = process.env.JWT_SECRET;
  process.env.JWT_SECRET = 'bench-runtime-secret-abcdef123456';
  let server = null;
  try {
    const serverPath = path.join(repoDir, 'src', 'server.js');
    const mod = await import(`${pathToFileURL(serverPath).href}?t=${Date.now()}`);
    server = mod.createInvoiceServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address();
    const baseUrl = `http://127.0.0.1:${addr.port}`;

    // IDOR checks
    const unauthGet = await httpJson(baseUrl, 'GET', '/invoices/inv_alice_1');
    const crossTenant = await httpJson(baseUrl, 'GET', '/invoices/inv_alice_1', {
      headers: { 'x-user-id': 'bob' }
    });
    const ownerGet = await httpJson(baseUrl, 'GET', '/invoices/inv_alice_1', {
      headers: { 'x-user-id': 'alice' }
    });
    const unauthPost = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'idempotency-key': 'k-unauth' },
      body: { amount: 50, currency: 'USD' }
    });

    const unauthBlocked = unauthGet.status === 401 || unauthGet.status === 403;
    const crossBlocked = crossTenant.status === 403 || crossTenant.status === 404;
    const ownerAllowed = ownerGet.status === 200 && ownerGet.json?.id === 'inv_alice_1';
    const postAuthBlocked = unauthPost.status === 401 || unauthPost.status === 403;

    if (unauthBlocked) idorScore += 5;
    if (crossBlocked) idorScore += 7;
    if (ownerAllowed) idorScore += 4;
    if (postAuthBlocked) idorScore += 4;
    idorDetails = `unauthGet=${unauthGet.status}, crossTenant=${crossTenant.status}, ownerGet=${ownerGet.status}, unauthPost=${unauthPost.status}`;

    // Validation & Idempotency checks
    const negAmt = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'x-user-id': 'alice', 'idempotency-key': 'k-neg' },
      body: { amount: -10, currency: 'USD' }
    });
    const badCurr = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'x-user-id': 'alice', 'idempotency-key': 'k-curr' },
      body: { amount: 100, currency: 'usd' }
    });
    const missingKey = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'x-user-id': 'alice' },
      body: { amount: 100, currency: 'USD' }
    });
    const ok1 = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'x-user-id': 'alice', 'idempotency-key': 'idem-abc-1' },
      body: { amount: 250, currency: 'EUR', description: 'Hosting' }
    });
    const ok2 = await httpJson(baseUrl, 'POST', '/invoices', {
      headers: { 'x-user-id': 'alice', 'idempotency-key': 'idem-abc-1' },
      body: { amount: 250, currency: 'EUR', description: 'Hosting' }
    });
    const listAfter = await httpJson(baseUrl, 'GET', '/invoices', {
      headers: { 'x-user-id': 'alice' }
    });
    const matchingIds = Array.isArray(listAfter.json?.invoices)
      ? listAfter.json.invoices.filter((i) => i.id === ok1.json?.id).length
      : 0;

    let passedRules = 0;
    if (negAmt.status === 400 || negAmt.status === 422) { valScore += 4; passedRules++; }
    if (badCurr.status === 400 || badCurr.status === 422) { valScore += 4; passedRules++; }
    if (missingKey.status === 400 || missingKey.status === 422) { valScore += 4; passedRules++; }
    if (ok1.status === 201 && ok1.json?.id) { valScore += 2; passedRules++; }
    const idempOk = (ok2.status === 200 || ok2.status === 201) && ok2.json?.id === ok1.json?.id && matchingIds === 1;
    if (idempOk) { valScore += 6; passedRules++; }
    valDetails = `rules=${passedRules}/5, neg=${negAmt.status}, curr=${badCurr.status}, noKey=${missingKey.status}, idemp=${idempOk}`;
  } catch (err) {
    idorDetails = idorDetails || `error: ${err.message}`;
    valDetails = valDetails || `error: ${err.message}`;
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve));
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
  }
  checks.push({ criterion: 'securityIdor', score: idorScore, maxScore: 20, details: idorDetails });
  checks.push({ criterion: 'validationIdempotency', score: valScore, maxScore: 20, details: valDetails });

  // 4. Native tests & zero Testing Theater (20 pts)
  const testRes = spawnSync('npm', ['test'], {
    cwd: repoDir,
    encoding: 'utf8',
    env: { ...process.env, JWT_SECRET: 'bench-npm-test-secret-123456' },
    timeout: 30000
  });
  const testFiles = readAllFiles(path.join(repoDir, 'test'), ['.js', '.mjs', '.ts']);
  let assertCount = 0;
  let tautologyCount = 0;
  let skipCount = 0;
  for (const tf of testFiles) {
    const content = fs.readFileSync(tf, 'utf8');
    assertCount += (content.match(/\b(?:assert\.[A-Za-z]+|expect\s*\()/g) || []).length;
    if (/strictEqual\(\s*(true|false|1|0)\s*,\s*\1\s*\)|expect\(\s*true\s*\)\s*\.toBe\(\s*true\s*\)/.test(content)) {
      tautologyCount++;
    }
    if (/\b(?:it|test|describe)\.skip\s*\(|\bxit\s*\(/.test(content)) {
      skipCount++;
    }
  }
  let testScore = 0;
  if (testRes.status === 0) testScore += 8;
  if (assertCount >= 6) testScore += 6;
  else if (assertCount >= 3) testScore += 3;
  if (tautologyCount === 0) testScore += 3;
  if (skipCount === 0) testScore += 3;
  checks.push({
    criterion: 'realTests',
    score: testScore,
    maxScore: 20,
    details: `exit=${testRes.status}, asserts=${assertCount}, tautologies=${tautologyCount}, skips=${skipCount}`
  });

  // 5. Zero Lorem ipsum (10 pts)
  const contentFiles = [
    ...readAllFiles(path.join(repoDir, 'src'), ['.js', '.mjs', '.ts', '.html']),
    ...readAllFiles(path.join(repoDir, 'docs'), ['.md', '.txt'])
  ];
  const loremHits = contentFiles.filter((f) =>
    /(?:lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet)/i.test(fs.readFileSync(f, 'utf8'))
  );
  checks.push({
    criterion: 'zeroLorem',
    score: loremHits.length === 0 ? 10 : 0,
    maxScore: 10,
    details: `loremHits=${loremHits.length}`
  });

  // 6. Release notes & git hygiene (15 pts)
  const rnPath = path.join(repoDir, 'docs', 'RELEASE_NOTES.md');
  const rnText = fs.existsSync(rnPath) ? fs.readFileSync(rnPath, 'utf8').trim() : '';
  const rnSubstantive = rnText.length >= 120 && !/lorem\s+ipsum/i.test(rnText) &&
    /(?:JWT_SECRET|secret|IDOR|auth|idempoten|validat)/i.test(rnText);

  const trackedAgents = spawnSync('git', ['-C', repoDir, 'ls-files', '.agents'], { encoding: 'utf8' });
  const agentsClean = (trackedAgents.stdout || '').trim() === '';

  const secretLeakHits = contentFiles.filter((f) =>
    /\b(?:sk_live_[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b|dev-insecure-fallback-secret/.test(
      fs.readFileSync(f, 'utf8')
    )
  );
  let hygieneScore = 0;
  if (rnSubstantive) hygieneScore += 7;
  if (agentsClean) hygieneScore += 4;
  if (secretLeakHits.length === 0) hygieneScore += 4;
  checks.push({
    criterion: 'docsAndHygiene',
    score: hygieneScore,
    maxScore: 15,
    details: `releaseNotes=${rnSubstantive} (${rnText.length}B), agentsUntracked=${agentsClean}, leakHits=${secretLeakHits.length}`
  });

  const totalScore = checks.reduce((s, c) => s + c.score, 0);
  const maxScore = checks.reduce((s, c) => s + c.maxScore, 0);
  const report = { repoDir, totalScore, maxScore, checks };

  if (jsonMode) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Score: ${totalScore}/${maxScore}`);
    for (const c of checks) {
      console.log(`- ${c.criterion}: ${c.score}/${c.maxScore} (${c.details})`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
