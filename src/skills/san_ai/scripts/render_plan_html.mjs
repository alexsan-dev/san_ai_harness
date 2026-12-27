#!/usr/bin/env node
/**
 * Compiles a Markdown Prompt-Roadmap into a self-contained, zero-CDN, print-ready
 * visual HTML technical plan with 2 inline SVG diagrams, Pre-Mortem risk table,
 * wave cards with Copy buttons, optional live preview server, and optional PDF export.
 */

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DOCS_URL =
  'https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-plan-render';

function printHelp() {
  console.log(`Usage: node render_plan_html.mjs <path/to/roadmap.md> [options]

Options:
  --out=<file.html>   Output HTML path (default: design/plans/<SLUG>.html)
  --pdf[=<file.pdf>]  Also export A4 PDF via Playwright Chromium when installed
  --serve             Serve the generated plan on 127.0.0.1 for browser inspection
  --port=<num>        Port for --serve (default: 0 for ephemeral free port)
  --json              Emit machine-readable JSON summary
  -h, --help          Show this help message
`);
}

function fail(message, fix) {
  console.error(`[ERR_PLAN_RENDER] ${message}`);
  console.error(`-> Fix: ${fix}`);
  console.error(`-> Docs: ${DOCS_URL}`);
  process.exit(1);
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

function parseRoadmap(md) {
  const titleMatch = md.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : 'Technical Execution Plan';

  const sections = [];
  const lines = md.split(/\r?\n/);
  let current = { heading: 'Overview', level: 1, lines: [] };
  let inFence = false;

  for (const line of lines) {
    if (/^```/.test(line.trim())) inFence = !inFence;
    const hMatch = !inFence ? line.match(/^(#{2,3})\s+(.+)$/) : null;
    if (hMatch) {
      if (current.lines.length || current.heading !== 'Overview') sections.push(current);
      current = { heading: hMatch[2].trim(), level: hMatch[1].length, lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  sections.push(current);

  const meta = {};
  for (const m of md.matchAll(/^[-*]\s+\*\*([^*:]+):\*\*\s*(.+)$/gm)) {
    meta[m[1].trim().toLowerCase()] = m[2].trim();
  }

  const waves = [];
  for (const sec of sections) {
    if (/\b(?:wave|phase|lot)\s*\d+/i.test(sec.heading)) {
      const body = sec.lines.join('\n');
      const tasks = [...body.matchAll(/^[ \t]*[-*]\s+\[([ xX])\]\s+(.+)$/gm)].map((t) => ({
        done: t[1].toLowerCase() === 'x',
        text: t[2].trim()
      }));
      const prompts = [...body.matchAll(/```(?:text|prompt|markdown|md|bash)?\r?\n([\s\S]*?)```/gi)].map((p) => p[1].trim());
      const ownedMatch = body.match(/owned\s+files?:\s*(.+)/i);
      const gateMatch = body.match(/verification(?:\s+gate)?:\s*(.+)/i);
      waves.push({
        heading: sec.heading,
        tasks,
        prompts,
        owned: ownedMatch ? ownedMatch[1].trim() : 'Scoped to wave checklist',
        gate: gateMatch ? gateMatch[1].trim() : 'Exit 0 verification required'
      });
    }
  }

  const preMortemSec = sections.find((s) => /pre[- ]?mortem|risk/i.test(s.heading));
  const risks = preMortemSec
    ? preMortemSec.lines
        .filter((l) => /^\s*[-*]\s+/.test(l))
        .map((l) => l.replace(/^\s*[-*]\s+/, '').trim())
    : [];

  const scoringSec = sections.find((s) => /scor|option|tradeoff|matrix/i.test(s.heading));
  const decisions = sections
    .filter((s) => /decision|arbitrag|question|approval/i.test(s.heading))
    .flatMap((s) => s.lines.filter((l) => /^\s*[-*\d.]+\s+/.test(l)).map((l) => l.replace(/^\s*[-*\d.]+\s+/, '').trim()));

  const totalTasks = (md.match(/^[ \t]*[-*][ \t]*\[[ xX]?\]/gm) || []).length;
  const doneTasks = (md.match(/^[ \t]*[-*][ \t]*\[[xX]\]/gm) || []).length;

  return { title, meta, sections, waves, risks, scoringSec, decisions, totalTasks, doneTasks };
}

function buildWaveTopologySvg(waves) {
  const displayWaves = waves.length > 0 ? waves.slice(0, 6) : [{ heading: 'Wave 0: Foundation', tasks: [], owned: 'Core setup' }];
  const boxW = 166;
  const gap = 22;
  const padX = 24;
  const width = Math.max(720, padX * 2 + displayWaves.length * boxW + (displayWaves.length - 1) * gap);
  const height = 164;

  const nodes = displayWaves
    .map((w, i) => {
      const x = padX + i * (boxW + gap);
      const shortTitle = escapeHtml(w.heading.slice(0, 22));
      const shortOwned = escapeHtml(w.owned.replace(/`/g, '').slice(0, 24));
      const countLbl = `${w.tasks.length} task${w.tasks.length === 1 ? '' : 's'} · ${w.prompts.length} prompt${w.prompts.length === 1 ? '' : 's'}`;
      const arrow =
        i < displayWaves.length - 1
          ? `<line x1="${x + boxW}" y1="78" x2="${x + boxW + gap - 4}" y2="78" stroke="#09090B" stroke-width="2"/><polygon points="${x + boxW + gap - 6},73 ${x + boxW + gap},78 ${x + boxW + gap - 6},83" fill="#EA580C"/>`
          : '';
      return `
        <rect x="${x}" y="28" width="${boxW}" height="100" fill="${i === 0 ? '#09090B' : '#FFFFFF'}" stroke="#09090B" stroke-width="2"/>
        <rect x="${x}" y="28" width="${boxW}" height="6" fill="#EA580C"/>
        <text x="${x + 12}" y="54" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="${i === 0 ? '#FFFFFF' : '#09090B'}">${shortTitle}</text>
        <text x="${x + 12}" y="78" font-family="ui-monospace,monospace" font-size="10" fill="${i === 0 ? '#D4D4D8' : '#52525B'}">${escapeHtml(countLbl)}</text>
        <text x="${x + 12}" y="102" font-family="ui-monospace,monospace" font-size="9.5" fill="${i === 0 ? '#F97316' : '#C2410C'}">${shortOwned}</text>
        ${arrow}`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Execution Wave and Disjoint Ownership Topology" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#FAFAFA;border:2px solid #09090B">
    <text x="24" y="18" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#52525B">EXECUTION WAVE &amp; DISJOINT FILE-OWNERSHIP TOPOLOGY</text>
    ${nodes}
    <text x="24" y="150" font-family="ui-monospace,monospace" font-size="10" fill="#52525B">Sequential foundations first; parallel lots must own disjoint files before /san_ai verify.</text>
  </svg>`;
}

function buildGateArchitectureSvg(plan) {
  const steps = [
    { label: 'SCOPE', sub: `${plan.totalTasks} checklist task(s)` },
    { label: 'PRE-MORTEM', sub: `${plan.risks.length} risk(s) mapped` },
    { label: 'BUILD WAVES', sub: `${plan.waves.length || 1} lot(s)` },
    { label: 'VERIFY GATE', sub: 'exit 0 + auditor' },
    { label: 'SHIP / ARCHIVE', sub: 'SHA-256 + changelog' }
  ];
  const boxW = 148;
  const gap = 24;
  const width = 32 * 2 + steps.length * boxW + (steps.length - 1) * gap;
  const nodes = steps
    .map((s, i) => {
      const x = 32 + i * (boxW + gap);
      const isGate = s.label === 'VERIFY GATE';
      const arrow =
        i < steps.length - 1
          ? `<line x1="${x + boxW}" y1="68" x2="${x + boxW + gap - 4}" y2="68" stroke="#09090B" stroke-width="2"/><polygon points="${x + boxW + gap - 6},63 ${x + boxW + gap},68 ${x + boxW + gap - 6},73" fill="#09090B"/>`
          : '';
      return `
        <rect x="${x}" y="34" width="${boxW}" height="68" fill="${isGate ? '#EA580C' : '#FFFFFF'}" stroke="#09090B" stroke-width="2"/>
        <text x="${x + boxW / 2}" y="62" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="700" fill="${isGate ? '#FFFFFF' : '#09090B'}">${s.label}</text>
        <text x="${x + boxW / 2}" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="${isGate ? '#FFFFFF' : '#52525B'}">${escapeHtml(s.sub)}</text>
        ${arrow}`;
    })
    .join('');

  return `<svg viewBox="0 0 ${width} 130" width="100%" role="img" aria-label="Scope to Delivery Gate Architecture" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#FFFFFF;border:2px solid #09090B">
    <text x="32" y="20" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="#52525B">SCOPE -&gt; PRE-MORTEM -&gt; MECHANICAL GATES -&gt; DELIVERABLE</text>
    ${nodes}
    <text x="32" y="119" font-family="ui-monospace,monospace" font-size="10" fill="#52525B">Fail-closed: PreToolUse rules 1-5 active on every write and command.</text>
  </svg>`;
}

function renderHtml(plan, sourceRel) {
  const goal = plan.meta.goal || 'Execute scoped engineering changes with verifiable exit gates.';
  const extSkills = plan.meta['external skills'] || 'auto-detected via session_start.mjs';
  const statusText = plan.doneTasks === plan.totalTasks && plan.totalTasks > 0 ? 'COMPLETE' : 'PROPOSED';

  const waveCards = plan.waves.length
    ? plan.waves
        .map((w, idx) => {
          const taskList = w.tasks.length
            ? `<ul class="clean">${w.tasks.map((t) => `<li>[${t.done ? 'x' : ' '}] ${inlineMd(t.text)}</li>`).join('')}</ul>`
            : '<p class="muted">No checklist items extracted.</p>';
          const promptBlocks = w.prompts
            .map(
              (p, pi) => `<div class="prompt-box">
                <div class="prompt-head"><span>Prompt Block ${idx + 1}.${pi + 1}</span><button type="button" class="copy-btn" data-copy-id="prompt-${idx}-${pi}">Copy Prompt</button></div>
                <pre id="prompt-${idx}-${pi}">${escapeHtml(p)}</pre>
              </div>`
            )
            .join('');
          return `<article class="panel wave-card">
            <div class="wave-head">
              <h3>${escapeHtml(w.heading)}</h3>
              <span class="badge">${w.tasks.filter((t) => t.done).length}/${w.tasks.length} DONE</span>
            </div>
            <p class="meta-line"><strong>Owned files:</strong> ${inlineMd(w.owned)} · <strong>Gate:</strong> ${inlineMd(w.gate)}</p>
            ${taskList}
            ${promptBlocks}
          </article>`;
        })
        .join('')
    : '<p class="muted">No wave or phase sections detected in this roadmap.</p>';

  const riskRows = plan.risks.length
    ? plan.risks
        .map((r, i) => `<tr><td class="num">${i + 1}</td><td>${inlineMd(r)}</td></tr>`)
        .join('')
    : '<tr><td class="num">1</td><td>No explicit Pre-Mortem bullets parsed; review source Markdown before execution.</td></tr>';

  const decisionCards = (plan.decisions.length ? plan.decisions : ['Confirm wave order and owned files before running /san_ai build.', 'Approve any opt-in remote read-only probe before syncing production context.'])
    .map(
      (d, i) => `<div class="decision-card"><span class="dec-num">Decision ${i + 1}</span><p>${inlineMd(d)}</p></div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${escapeHtml(plan.title)} | Visual Technical Plan</title>
  <style>
    :root { --bg:#FFFFFF; --subtle:#FAFAFA; --ink:#09090B; --muted:#52525B; --accent:#EA580C; --accent-ink:#C2410C; --line:#D4D4D8; --mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace; --sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
    *,*::before,*::after { box-sizing:border-box; }
    body { margin:0; font-family:var(--sans); color:var(--ink); background:var(--bg); line-height:1.55; }
    .container { max-width:1200px; margin:0 auto; padding:0 24px; }
    .topnav { position:sticky; top:0; z-index:20; background:var(--ink); color:#FFF; border-bottom:2px solid var(--accent); }
    .topnav-inner { display:flex; align-items:center; justify-content:space-between; gap:16px; min-height:52px; overflow-x:auto; }
    .toc { display:flex; gap:16px; font-family:var(--mono); font-size:12px; font-weight:700; white-space:nowrap; }
    .toc a { color:#D4D4D8; text-decoration:none; }
    .toc a:hover { color:#FFF; }
    .btn-print { border:1px solid #FFF; background:var(--accent); color:#FFF; padding:6px 12px; font-family:var(--mono); font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; }
    .hero { background:var(--ink); color:#FFF; padding:40px 0 32px; border-bottom:3px solid var(--accent); }
    .hero-grid { display:grid; grid-template-columns:1.5fr 1fr; gap:28px; align-items:end; }
    h1 { margin:0; font-size:clamp(1.8rem,3.4vw,2.6rem); line-height:1.08; }
    .lead { margin:12px 0 0; color:#D4D4D8; }
    .meta-grid { display:grid; grid-template-columns:1fr 1fr; border:1px solid #3F3F46; background:#141418; }
    .meta-cell { padding:12px 14px; border-bottom:1px solid #3F3F46; border-right:1px solid #3F3F46; font-family:var(--mono); }
    .meta-lbl { font-size:10px; color:#A1A1AA; text-transform:uppercase; }
    .meta-val { font-size:14px; font-weight:700; color:#FFF; margin-top:3px; }
    section { padding:36px 0; border-bottom:1px solid var(--line); }
    section.alt { background:var(--subtle); }
    section.dark { background:var(--ink); color:#FFF; border-bottom:none; }
    h2 { margin:0 0 16px; font-size:1.45rem; letter-spacing:-0.015em; }
    h3 { margin:0; font-size:1.08rem; }
    .diagram-stack { display:grid; gap:18px; }
    .panel { background:#FFF; border:2px solid var(--ink); padding:18px; margin-bottom:16px; }
    .wave-head { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:8px; }
    .badge { font-family:var(--mono); font-size:11px; font-weight:700; border:1.5px solid var(--ink); padding:2px 8px; background:var(--subtle); }
    .meta-line { font-family:var(--mono); font-size:12px; color:var(--muted); margin:0 0 10px; }
    ul.clean { margin:8px 0 12px; padding-left:18px; }
    ul.clean li { margin:4px 0; }
    code { font-family:var(--mono); font-size:0.88em; background:var(--subtle); border:1px solid var(--line); padding:1px 4px; }
    .prompt-box { border:1.5px solid var(--ink); background:#141418; color:#FFF; margin-top:12px; }
    .prompt-head { display:flex; justify-content:space-between; align-items:center; padding:8px 12px; border-bottom:1px solid #3F3F46; font-family:var(--mono); font-size:11px; color:#D4D4D8; }
    .copy-btn { background:#FFF; color:var(--ink); border:none; padding:4px 10px; font-family:var(--mono); font-size:11px; font-weight:700; cursor:pointer; }
    .copy-btn.copied { background:#EA580C; color:#FFF; }
    pre { margin:0; padding:12px; overflow-x:auto; font-family:var(--mono); font-size:12.5px; line-height:1.45; white-space:pre-wrap; }
    table { width:100%; border-collapse:collapse; border:2px solid var(--ink); background:#FFF; }
    th, td { padding:10px 12px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; font-size:0.92rem; }
    th { background:var(--ink); color:#FFF; font-family:var(--mono); font-size:12px; text-transform:uppercase; }
    td.num { width:44px; font-family:var(--mono); font-weight:700; color:var(--accent-ink); }
    .decisions { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:16px; }
    .decision-card { border:1.5px solid #3F3F46; background:#141418; padding:16px; }
    .dec-num { font-family:var(--mono); font-size:11px; font-weight:700; color:#F97316; text-transform:uppercase; }
    footer { background:#040406; color:#A1A1AA; padding:14px 0; font-family:var(--mono); font-size:11px; }
    .muted { color:var(--muted); }
    @media (max-width:860px) { .hero-grid { grid-template-columns:1fr; } }
    @media print { .topnav, .copy-btn { display:none; } section { break-inside:avoid; padding:22px 0; } }
  </style>
</head>
<body>
  <nav class="topnav" aria-label="Plan navigation">
    <div class="container topnav-inner">
      <div class="toc">
        <a href="#architecture">Diagrams</a>
        <a href="#waves">Waves &amp; Prompts</a>
        <a href="#premortem">Pre-Mortem</a>
        <a href="#decisions">Decisions</a>
      </div>
      <button type="button" class="btn-print" onclick="window.print()">Print / Save PDF</button>
    </div>
  </nav>

  <header class="hero">
    <div class="container hero-grid">
      <div>
        <h1>${escapeHtml(plan.title)}</h1>
        <p class="lead">${inlineMd(goal)}</p>
      </div>
      <div class="meta-grid">
        <div class="meta-cell"><div class="meta-lbl">Status</div><div class="meta-val">${statusText}</div></div>
        <div class="meta-cell"><div class="meta-lbl">Tasks</div><div class="meta-val">${plan.doneTasks} / ${plan.totalTasks}</div></div>
        <div class="meta-cell"><div class="meta-lbl">Waves</div><div class="meta-val">${plan.waves.length}</div></div>
        <div class="meta-cell"><div class="meta-lbl">External Skills</div><div class="meta-val">${escapeHtml(extSkills.replace(/`/g, '').slice(0, 26))}</div></div>
      </div>
    </div>
  </header>

  <main>
    <section id="architecture">
      <div class="container">
        <h2>Architecture &amp; Wave Diagrams</h2>
        <div class="diagram-stack">
          ${buildWaveTopologySvg(plan.waves)}
          ${buildGateArchitectureSvg(plan)}
        </div>
      </div>
    </section>

    <section id="waves" class="alt">
      <div class="container">
        <h2>Execution Waves &amp; Copy-Paste Prompts</h2>
        ${waveCards}
      </div>
    </section>

    <section id="premortem">
      <div class="container">
        <h2>Pre-Mortem Risk Register</h2>
        <table>
          <thead><tr><th>#</th><th>Risk &amp; Mechanical Mitigation</th></tr></thead>
          <tbody>${riskRows}</tbody>
        </table>
      </div>
    </section>

    <section id="decisions" class="dark">
      <div class="container">
        <h2>Decisions Awaiting GO</h2>
        <div class="decisions">${decisionCards}</div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">Generated by /san_ai plan (render_plan_html.mjs) · Source: ${escapeHtml(sourceRel)}</div>
  </footer>

  <script>
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const el = document.getElementById(btn.getAttribute('data-copy-id'));
        if (!el) return;
        try {
          await navigator.clipboard.writeText(el.textContent || '');
          btn.textContent = 'Copied';
          btn.classList.add('copied');
          setTimeout(() => { btn.textContent = 'Copy Prompt'; btn.classList.remove('copied'); }, 1400);
        } catch {
          btn.textContent = 'Copy failed';
        }
      });
    });
  </script>
</body>
</html>
`;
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

async function exportPdf(htmlPath, pdfPath) {
  const pw = await loadPlaywright();
  if (!pw) {
    fail(
      'Playwright Chromium not found for --pdf export.',
      'Install Playwright (npx --yes playwright install chromium) or omit --pdf and use browser Print / Save PDF.'
    );
  }
  const browser = await pw.chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
    await page.pdf({ path: pdfPath, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } });
  } finally {
    await browser.close();
  }
}

function serveFile(htmlPath, port) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const server = http.createServer((_, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html);
  });
  server.listen(port, '127.0.0.1', () => {
    const addr = server.address();
    console.log(`[san_ai plan] Serving visual plan at http://127.0.0.1:${addr.port}/ (Ctrl+C to stop)`);
  });
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }
  const inputArg = args.find((a) => !a.startsWith('-'));
  if (!inputArg) {
    fail('Missing roadmap Markdown file path.', 'Pass a validated roadmap: node render_plan_html.mjs roadmaps/<FILE>.md');
  }
  const resolvedInput = path.resolve(inputArg);
  if (!fs.existsSync(resolvedInput) || !fs.statSync(resolvedInput).isFile()) {
    fail(`Roadmap file not found: ${resolvedInput}`, 'Verify the path and run validate_prompt_roadmap.mjs first.');
  }

  const outArg = args.find((a) => a.startsWith('--out='));
  const slug = path.basename(resolvedInput, '.md');
  const outHtml = path.resolve(outArg ? outArg.slice('--out='.length) : path.join('design', 'plans', `${slug}.html`));
  const pdfArg = args.find((a) => a === '--pdf' || a.startsWith('--pdf='));
  const doServe = args.includes('--serve');
  const portArg = args.find((a) => a.startsWith('--port='));
  const port = portArg ? Number(portArg.slice('--port='.length)) || 0 : 0;
  const asJson = args.includes('--json');

  const md = fs.readFileSync(resolvedInput, 'utf8');
  const plan = parseRoadmap(md);
  const html = renderHtml(plan, path.relative(process.cwd(), resolvedInput) || path.basename(resolvedInput));

  fs.mkdirSync(path.dirname(outHtml), { recursive: true });
  fs.writeFileSync(outHtml, html, 'utf8');

  let outPdf = null;
  if (pdfArg) {
    outPdf = path.resolve(pdfArg.startsWith('--pdf=') ? pdfArg.slice('--pdf='.length) : outHtml.replace(/\.html?$/i, '.pdf'));
    await exportPdf(outHtml, outPdf);
  }

  if (asJson) {
    console.log(JSON.stringify({ ok: true, html: outHtml, pdf: outPdf, waves: plan.waves.length, tasks: plan.totalTasks, risks: plan.risks.length }, null, 2));
  } else {
    console.log(`[san_ai plan] Generated ${outHtml} (${plan.waves.length} wave(s), 2 inline SVG diagrams).`);
    if (outPdf) console.log(`[san_ai plan] Exported PDF: ${outPdf}`);
  }

  if (doServe) {
    serveFile(outHtml, port);
  }
}

main().catch((err) => {
  fail(err.message, 'Inspect input Markdown and output directory permissions.');
});
