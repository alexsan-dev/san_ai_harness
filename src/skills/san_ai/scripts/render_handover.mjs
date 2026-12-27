#!/usr/bin/env node
/**
 * Compiles a /docs/ handover kit into a dual-audience (Staff + Engineering)
 * printable HANDOVER.html and optional A4 HANDOVER.pdf with fail-closed secret scanning.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DOCS_URL =
  'https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-handover-secret';

const SECRET_PATTERNS = [
  { name: 'Live API key', re: /\b(?:sk_live_[A-Za-z0-9]{16,}|whsec_[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/ },
  { name: 'Private key header', re: /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/ },
  { name: 'Database URL with real password', re: /\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis):\/\/[^:\s/'"`]+:(?!change[-_]?me|your[-_]?|example|placeholder|password|secret|\$\{|<\w+>)[^\s@'"`]{6,}@(?!localhost\b|127\.0\.0\.1\b|example\.|db\.example)[A-Za-z0-9._-]+/i }
];

function printHelp() {
  console.log(`Usage: node render_handover.mjs [options]

Options:
  --dir=<docs_dir>        Source docs directory (default: ./docs)
  --out-html=<file.html>  Output HTML path (default: <docs_dir>/HANDOVER.html)
  --out-pdf=<file.pdf>    Output PDF path (default: <docs_dir>/HANDOVER.pdf)
  --no-pdf                Skip PDF export (HTML + secret scan only)
  --check-secrets         Run fail-closed secret scan only and exit
  --json                  Emit JSON summary
  -h, --help              Show this help message
`);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inlineMd(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function renderBasicMarkdown(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inCode = false;
  let inList = false;
  let codeBuf = [];

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      if (inCode) {
        out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
        codeBuf = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      closeList();
      const lvl = Math.min(4, Math.max(2, h[1].length));
      out.push(`<h${lvl}>${inlineMd(h[2].trim())}</h${lvl}>`);
      continue;
    }
    const li = line.match(/^\s*[-*]\s+(.+)$/);
    if (li) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${inlineMd(li[1])}</li>`);
      continue;
    }
    if (!line.trim()) {
      closeList();
      continue;
    }
    if (/^\s*\|/.test(line)) {
      closeList();
      out.push(`<p class="tbl-line">${inlineMd(line.trim())}</p>`);
      continue;
    }
    closeList();
    out.push(`<p>${inlineMd(line.trim())}</p>`);
  }
  closeList();
  if (inCode) out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
  return out.join('\n');
}

function scanSecrets(docsDir) {
  const hits = [];
  const walk = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(?:md|svg|txt)$/i.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        for (const pat of SECRET_PATTERNS) {
          if (pat.re.test(text)) {
            hits.push({ file: path.relative(docsDir, full), rule: pat.name });
          }
        }
      }
    }
  };
  walk(docsDir);
  return hits;
}

function buildTopologySvg(docNames, diagramNames) {
  const layers = [
    { name: 'PRODUCT', sub: 'Users & Scope', active: docNames.some((n) => /product|overview|readme/i.test(n)) },
    { name: 'ARCHITECTURE', sub: 'Code & Data', active: docNames.some((n) => /arch|system/i.test(n)) },
    { name: 'INTEGRATIONS', sub: 'APIs & Providers', active: docNames.some((n) => /integ|api/i.test(n)) },
    { name: 'INFRA / PROD', sub: 'Runtime & Backups', active: docNames.some((n) => /infra|prod|ops/i.test(n)) },
    { name: 'DEPLOY RUNBOOK', sub: 'CI & Rollback', active: docNames.some((n) => /deploy|runbook|ship/i.test(n)) }
  ];
  const boxW = 148;
  const gap = 22;
  const width = 48 + layers.length * boxW + (layers.length - 1) * gap;
  const nodes = layers
    .map((l, i) => {
      const x = 24 + i * (boxW + gap);
      const arrow =
        i < layers.length - 1
          ? `<line x1="${x + boxW}" y1="68" x2="${x + boxW + gap - 4}" y2="68" stroke="#09090B" stroke-width="2"/><polygon points="${x + boxW + gap - 6},63 ${x + boxW + gap},68 ${x + boxW + gap - 6},73" fill="#EA580C"/>`
          : '';
      return `
        <rect x="${x}" y="34" width="${boxW}" height="68" fill="${l.active ? '#09090B' : '#FFFFFF'}" stroke="#09090B" stroke-width="2"/>
        <text x="${x + boxW / 2}" y="62" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700" fill="${l.active ? '#FFFFFF' : '#09090B'}">${l.name}</text>
        <text x="${x + boxW / 2}" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="${l.active ? '#F97316' : '#52525B'}">${l.sub}</text>
        ${arrow}`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} 132" width="100%" role="img" aria-label="Handover System Layer Coverage" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#FAFAFA;border:2px solid #09090B">
    <text x="24" y="20" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#52525B">HANDOVER LAYER MAP · ${docNames.length} DOC(S) · ${diagramNames.length} EMBEDDED DIAGRAM(S)</text>
    ${nodes}
    <text x="24" y="120" font-family="ui-monospace,monospace" font-size="10" fill="#52525B">Filled = documented layer in /docs/ · Outlined = optional or pending layer.</text>
  </svg>`;
}

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const cache = path.join(os.homedir(), '.npm', '_npx');
    if (fs.existsSync(cache)) {
      for (const e of fs.readdirSync(cache, { withFileTypes: true })) {
        if (!e.isDirectory()) continue;
        const cand = path.join(cache, e.name, 'node_modules', 'playwright', 'index.mjs');
        if (fs.existsSync(cand)) return await import(pathToFileURL(cand).href);
      }
    }
    return null;
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }
  const dirArg = args.find((a) => a.startsWith('--dir='));
  const docsDir = path.resolve(dirArg ? dirArg.slice('--dir='.length) : path.join(process.cwd(), 'docs'));
  const htmlArg = args.find((a) => a.startsWith('--out-html='));
  const pdfArg = args.find((a) => a.startsWith('--out-pdf='));
  const outHtml = path.resolve(htmlArg ? htmlArg.slice('--out-html='.length) : path.join(docsDir, 'HANDOVER.html'));
  const outPdf = path.resolve(pdfArg ? pdfArg.slice('--out-pdf='.length) : path.join(docsDir, 'HANDOVER.pdf'));
  const noPdf = args.includes('--no-pdf');
  const checkOnly = args.includes('--check-secrets');
  const asJson = args.includes('--json');

  if (!fs.existsSync(docsDir) || !fs.statSync(docsDir).isDirectory()) {
    console.error(`[ERR_HANDOVER_SECRET] Docs directory not found: ${docsDir}`);
    console.error('-> Fix: Create docs/ markdown files or pass --dir=<docs_dir>.');
    console.error(`-> Docs: ${DOCS_URL}`);
    process.exit(1);
  }

  // Fail-closed secret scan BEFORE any HTML/PDF generation
  const secretHits = scanSecrets(docsDir);
  if (secretHits.length > 0) {
    if (asJson) {
      console.log(JSON.stringify({ ok: false, secretHits, docs: DOCS_URL }, null, 2));
    }
    console.error(`[ERR_HANDOVER_SECRET] Secret scan blocked handover build (${secretHits.length} hit(s)):`);
    for (const h of secretHits) {
      console.error(`  - ${h.file}: ${h.rule}`);
    }
    console.error('-> Fix: Remove real keys/credentials and replace with env var names or placeholders.');
    console.error(`-> Docs: ${DOCS_URL}`);
    process.exit(1);
  }

  if (checkOnly) {
    if (asJson) console.log(JSON.stringify({ ok: true, secretHits: [] }, null, 2));
    else console.log(`[san_ai handover] Secret scan clean (${docsDir}).`);
    return;
  }

  const docFiles = fs.readdirSync(docsDir)
    .filter((n) => n.endsWith('.md'))
    .sort();
  const diagramDir = path.join(docsDir, 'diagrams');
  const diagramFiles = fs.existsSync(diagramDir)
    ? fs.readdirSync(diagramDir).filter((n) => n.endsWith('.svg')).sort()
    : [];

  const embeddedDiagrams = diagramFiles
    .map((name) => {
      const svg = fs.readFileSync(path.join(diagramDir, name), 'utf8');
      return `<figure class="diagram"><figcaption>${escapeHtml(name)}</figcaption>${svg}</figure>`;
    })
    .join('\n');

  const docSections = docFiles
    .map((name) => {
      const content = fs.readFileSync(path.join(docsDir, name), 'utf8');
      const id = `doc-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      return `<section id="${id}" class="doc-section">
        <div class="doc-tag">${escapeHtml(name)}</div>
        ${renderBasicMarkdown(content)}
      </section>`;
    })
    .join('\n');

  const toc = docFiles
    .map((name) => `<a href="#doc-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${escapeHtml(name)}</a>`)
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Engineering &amp; Staff Handover Dossier</title>
  <style>
    :root { --ink:#09090B; --muted:#52525B; --line:#D4D4D8; --subtle:#FAFAFA; --accent:#EA580C; --mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace; --sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
    *,*::before,*::after { box-sizing:border-box; }
    body { margin:0; font-family:var(--sans); color:var(--ink); line-height:1.58; background:#FFF; }
    .container { max-width:1120px; margin:0 auto; padding:0 24px; }
    header { background:var(--ink); color:#FFF; padding:40px 0 30px; border-bottom:3px solid var(--accent); }
    h1 { margin:0; font-size:2.2rem; }
    .sub { color:#D4D4D8; margin:8px 0 0; }
    nav { background:#FAFAFA; border-bottom:1px solid var(--line); padding:10px 0; }
    .toc { display:flex; flex-wrap:wrap; gap:14px; font-family:var(--mono); font-size:12px; font-weight:700; }
    .toc a { color:var(--ink); text-decoration:none; }
    section.block { padding:30px 0; border-bottom:1px solid var(--line); }
    .doc-tag { display:inline-block; font-family:var(--mono); font-size:11px; font-weight:700; background:var(--ink); color:#F97316; padding:3px 8px; margin-bottom:10px; }
    .doc-section { padding:24px 0; border-bottom:1px solid var(--line); }
    .diagram { margin:16px 0; border:2px solid var(--ink); padding:12px; background:#FAFAFA; }
    .diagram figcaption { font-family:var(--mono); font-size:11px; font-weight:700; margin-bottom:8px; color:var(--muted); }
    code { font-family:var(--mono); font-size:0.88em; background:var(--subtle); border:1px solid var(--line); padding:1px 4px; }
    pre { background:#141418; color:#FFF; padding:12px; overflow-x:auto; font-family:var(--mono); font-size:12px; }
    pre code { background:none; border:none; padding:0; color:inherit; }
    .tbl-line { font-family:var(--mono); font-size:12px; margin:2px 0; }
    footer { padding:16px 0; font-family:var(--mono); font-size:11px; color:var(--muted); }
    @media print { nav { display:none; } .doc-section { break-inside:avoid; } }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <h1>Handover Dossier (Staff &amp; Engineering)</h1>
      <p class="sub">Compiled by /san_ai handover · Secret-scanned (0 findings) · ${docFiles.length} document(s), ${diagramFiles.length} diagram(s)</p>
    </div>
  </header>
  <nav aria-label="Handover contents"><div class="container toc">${toc}</div></nav>
  <main class="container">
    <section class="block">
      <h2>System Layer Coverage</h2>
      ${buildTopologySvg(docFiles, diagramFiles)}
      ${embeddedDiagrams}
    </section>
    ${docSections}
  </main>
  <footer><div class="container">SAN AI Harness v4.0 · Generated cleanly with zero secrets embedded.</div></footer>
</body>
</html>
`;

  fs.mkdirSync(path.dirname(outHtml), { recursive: true });
  fs.writeFileSync(outHtml, html, 'utf8');

  let pdfCreated = false;
  let pdfSkippedReason = null;
  if (!noPdf) {
    const pw = await loadPlaywright();
    if (!pw) {
      pdfSkippedReason = 'Playwright Chromium not installed; skipped PDF export (HTML generated).';
    } else {
      const browser = await pw.chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
      try {
        const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
        await page.goto(pathToFileURL(outHtml).href, { waitUntil: 'load' });
        await page.pdf({ path: outPdf, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
        pdfCreated = true;
      } finally {
        await browser.close();
      }
    }
  }

  if (asJson) {
    console.log(JSON.stringify({ ok: true, secretHits: 0, html: outHtml, pdf: pdfCreated ? outPdf : null, pdfSkippedReason, docs: docFiles.length, diagrams: diagramFiles.length }, null, 2));
  } else {
    console.log(`[san_ai handover] Secret scan clean. Generated ${outHtml} (${docFiles.length} docs, ${diagramFiles.length} SVG diagram(s)).`);
    if (pdfCreated) console.log(`[san_ai handover] Exported PDF: ${outPdf}`);
    else if (pdfSkippedReason) console.log(`[san_ai handover] ${pdfSkippedReason}`);
  }
}

main().catch((err) => {
  console.error(`[ERR_HANDOVER_SECRET] Handover generation failed: ${err.message}`);
  console.error(`-> Docs: ${DOCS_URL}`);
  process.exit(1);
});
