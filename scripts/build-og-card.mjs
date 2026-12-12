#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'site', 'og-card.png');
const PKG_PATH = path.join(ROOT_DIR, 'package.json');

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    // Fallback to cached npx Playwright binary so package.json keeps zero runtime deps.
    const npxCacheDir = path.join(os.homedir(), '.npm', '_npx');
    if (fs.existsSync(npxCacheDir)) {
      const entries = fs.readdirSync(npxCacheDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        const candidate = path.join(npxCacheDir, entry.name, 'node_modules', 'playwright', 'index.mjs');
        if (fs.existsSync(candidate)) {
          return await import(pathToFileURL(candidate).href);
        }
      }
    }
    throw new Error('Playwright not found in local node_modules or ~/.npm/_npx cache. Run: npx --yes playwright install chromium');
  }
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const pngSig = '89504e470d0a1a0a';
  if (buf.length < 24 || buf.subarray(0, 8).toString('hex') !== pngSig) {
    throw new Error(`Invalid PNG signature in ${filePath}`);
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length
  };
}

function buildHtml(version) {
  const titlebarStripeLight = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='1' y='1' fill='%2309090B'/%3E%3Crect width='4' height='1' y='3' fill='%2309090B'/%3E%3C/svg%3E")`;
  const titlebarStripeDark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='1' y='1' fill='%233F3F46'/%3E%3Crect width='4' height='1' y='3' fill='%233F3F46'/%3E%3C/svg%3E")`;
  const connectorDash = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='2'%3E%3Crect width='4' height='2' fill='%2309090B'/%3E%3C/svg%3E")`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Pixelify+Sans:wght@600;700&family=Public+Sans:wght@500;700&display=swap"/>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background-color: #FFFFFF;
    background-image: radial-gradient(#A1A1AA 1px, transparent 1px);
    background-size: 4px 4px;
    color: #09090B;
    font-family: 'Public Sans', system-ui, sans-serif;
  }
  .canvas {
    position: relative;
    width: 1200px;
    height: 630px;
    padding: 36px 40px;
    display: grid;
    grid-template-columns: 1.28fr 0.92fr;
    grid-template-rows: 1fr auto;
    gap: 20px;
  }
  .win {
    position: relative;
    background: #FFFFFF;
    border: 2px solid #09090B;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .win::after {
    content: "";
    position: absolute;
    inset: 6px -8px -8px 6px;
    z-index: 0;
    background-image: conic-gradient(
      #09090B 90deg,
      transparent 90deg 180deg,
      #09090B 180deg 270deg,
      transparent 270deg
    );
    background-size: 2px 2px;
    pointer-events: none;
  }
  .win > * {
    position: relative;
    z-index: 1;
  }
  .win-hero {
    grid-row: 1 / 3;
    background: #FFFFFF;
  }
  .win-dark {
    background: #09090B;
    color: #FFFFFF;
  }
  .titlebar {
    height: 36px;
    border-bottom: 2px solid #09090B;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 10px;
    background-color: #FFFFFF;
    background-image: ${titlebarStripeLight};
    flex-shrink: 0;
  }
  .titlebar-dark {
    background-color: #09090B;
    background-image: ${titlebarStripeDark};
    border-bottom-color: #FFFFFF;
  }
  .box {
    width: 14px;
    height: 14px;
    border: 2px solid #09090B;
    background: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .box-dark {
    border-color: #FFFFFF;
    background: #09090B;
  }
  .pill {
    background: #FFFFFF;
    color: #09090B;
    padding: 1px 12px;
    font-family: 'Pixelify Sans', monospace;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .pill-dark {
    background: #09090B;
    color: #FFFFFF;
  }
  .hero-body {
    flex: 1;
    background: #FFFFFF;
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }
  .brand-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .chassis-svg {
    border: 2px solid #09090B;
    background: #FFFFFF;
    padding: 3px;
    flex-shrink: 0;
  }
  .wordmark {
    font-family: 'Pixelify Sans', monospace;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .accent-us {
    color: #C2410C;
  }
  .version-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 700;
    color: #C2410C;
    border: 2px solid #09090B;
    padding: 4px 10px;
    background: #FFFFFF;
    white-space: nowrap;
  }
  h1 {
    font-family: 'Pixelify Sans', monospace;
    font-size: 54px;
    line-height: 0.98;
    letter-spacing: -0.025em;
    font-weight: 700;
    color: #09090B;
    margin-top: 14px;
  }
  .subtitle {
    margin-top: 14px;
    font-size: 18px;
    line-height: 1.4;
    font-weight: 500;
    color: #52525B;
  }
  .spec-row {
    margin-top: 16px;
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
  }
  .spec-chip {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    font-weight: 700;
    color: #09090B;
    border: 1.5px solid #09090B;
    background: #FAFAFA;
    padding: 5px 10px;
    white-space: nowrap;
  }
  .cli-frame {
    border: 2px solid #09090B;
    padding: 4px;
    background: #FFFFFF;
  }
  .cli-dashed {
    border: 2px dashed #EA580C;
    padding: 13px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #FFFFFF;
  }
  .cli-cmd {
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    font-weight: 700;
    color: #09090B;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .cli-prompt {
    color: #C2410C;
    margin-right: 6px;
  }
  .connector {
    position: absolute;
    left: calc(36px + (100% - 80px - 20px) * 0.5818 + 2px);
    top: 190px;
    width: 24px;
    height: 6px;
    display: flex;
    align-items: center;
    z-index: 3;
  }
  .conn-node {
    width: 6px;
    height: 6px;
    border: 1.5px solid #09090B;
    background: #FFFFFF;
  }
  .conn-line {
    flex: 1;
    height: 2px;
    background-image: ${connectorDash};
    background-repeat: repeat-x;
  }
  .trap-body {
    flex: 1;
    background: #09090B;
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 14px;
  }
  .trap-chips {
    display: flex;
    gap: 6px;
    flex-wrap: nowrap;
  }
  .trap-chip {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 7px;
    border: 1px solid #52525B;
    color: #D4D4D8;
    background: #09090B;
    white-space: nowrap;
  }
  .trap-chip.active {
    background: #FFFFFF;
    color: #09090B;
    border-color: #FFFFFF;
  }
  .trap-cmd {
    background: #141418;
    border: 1.5px solid #52525B;
    padding: 9px 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 15px;
    font-weight: 700;
    color: #FFFFFF;
  }
  .trap-cmd span {
    color: #F97316;
    margin-right: 6px;
  }
  .trap-verdict {
    border: 2px dashed #F97316;
    background: #141418;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .verdict-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .verdict-badge {
    font-family: 'Pixelify Sans', monospace;
    font-size: 22px;
    font-weight: 700;
    color: #F97316;
  }
  .verdict-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: #D4D4D8;
    font-variant-numeric: tabular-nums;
  }
  .verdict-msg {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13.5px;
    line-height: 1.4;
    color: #FFFFFF;
  }
  .bench-body {
    background: #FFFFFF;
    padding: 16px 20px;
  }
  .bench-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  .stat-card {
    border: 2px solid #09090B;
    padding: 10px 8px;
    text-align: center;
    background: #FFFFFF;
  }
  .stat-val {
    display: block;
    font-family: 'Pixelify Sans', monospace;
    font-size: 32px;
    line-height: 1.02;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: #09090B;
  }
  .stat-val.accent {
    color: #C2410C;
  }
  .stat-lbl {
    display: block;
    margin-top: 5px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #52525B;
  }
  .statusbar {
    height: 28px;
    border-top: 1px solid #09090B;
    background: #FFFFFF;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    color: #52525B;
    flex-shrink: 0;
  }
  .statusbar-dark {
    background: #09090B;
    border-top-color: #3F3F46;
    color: #D4D4D8;
  }
  .resize-hash {
    width: 11px;
    height: 11px;
    background: linear-gradient(
      -45deg,
      #09090B 1px,
      transparent 1px 3px,
      #09090B 3px 4px,
      transparent 4px 6px,
      #09090B 6px 7px,
      transparent 7px
    );
  }
  .resize-hash-dark {
    background: linear-gradient(
      -45deg,
      #A1A1AA 1px,
      transparent 1px 3px,
      #A1A1AA 3px 4px,
      transparent 4px 6px,
      #A1A1AA 6px 7px,
      transparent 7px
    );
  }
</style>
</head>
<body>
  <div class="canvas">
    <!-- Left Tall Window: SAN_INIT.CLI -->
    <article class="win win-hero">
      <div class="titlebar">
        <span class="box"><svg width="10" height="10" viewBox="0 0 10 10"><line x1="2" y1="2" x2="8" y2="8" stroke="#09090B" stroke-width="1.5"/><line x1="8" y1="2" x2="2" y2="8" stroke="#09090B" stroke-width="1.5"/></svg></span>
        <span class="pill">SAN_INIT.CLI</span>
        <span class="box"><svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="#09090B" stroke-width="1.5"/></svg></span>
      </div>
      <div class="hero-body">
        <div>
          <div class="brand-row">
            <div class="brand-left">
              <svg class="chassis-svg" width="52" height="52" viewBox="0 0 160 160" fill="none">
                <path d="M24 16H108V40H40V92H16V24L24 16Z" fill="#09090B"/>
                <path d="M120 68H144V136L136 144H52V120H120V68Z" fill="#09090B"/>
                <path d="M120 16H136L144 24V56H120V16Z" fill="#A1A1AA"/>
                <path d="M16 104H40V144H24L16 136V104Z" fill="#A1A1AA"/>
                <path d="M52 68H108L112 72V88L108 92H52L48 88V72L52 68Z" fill="#EA580C"/>
                <rect x="76" y="76" width="8" height="8" fill="#FFFFFF"/>
              </svg>
              <span class="wordmark">san<span class="accent-us">_</span>ai<span class="accent-us">_</span>harness</span>
            </div>
            <span class="version-tag">v${version} · MIT</span>
          </div>

          <h1>STOP FAKE TESTS BEFORE DISK WRITE.</h1>
          <p class="subtitle">Mechanical guardrails &amp; 8-agent orchestration for Google Antigravity &amp; OpenCode v2.3.</p>

          <div class="spec-row">
            <span class="spec-chip">3 HOOKS</span>
            <span class="spec-chip">8 AGENTS (3 READ-ONLY)</span>
            <span class="spec-chip">17 SKILLS</span>
            <span class="spec-chip">120K CAP</span>
          </div>
        </div>

        <div class="cli-frame">
          <div class="cli-dashed">
            <code class="cli-cmd"><span class="cli-prompt">$</span>npx @alexsan-dev/san-ai-harness init --opencode</code>
          </div>
        </div>
      </div>
      <div class="statusbar">
        <span>LINUX · MACOS · WINDOWS WSL2</span>
        <span class="resize-hash"></span>
      </div>
    </article>

    <!-- Dotted 1-Bit Connector -->
    <div class="connector">
      <span class="conn-node"></span>
      <span class="conn-line"></span>
      <span class="conn-node"></span>
    </div>

    <!-- Top-Right Dark Window: PRE_TOOL_GUARD.MJS -->
    <article class="win win-dark">
      <div class="titlebar titlebar-dark">
        <span class="box box-dark"><svg width="10" height="10" viewBox="0 0 10 10"><line x1="2" y1="2" x2="8" y2="8" stroke="#FFFFFF" stroke-width="1.5"/><line x1="8" y1="2" x2="2" y2="8" stroke="#FFFFFF" stroke-width="1.5"/></svg></span>
        <span class="pill pill-dark">PRE_TOOL_GUARD.MJS</span>
        <span class="box box-dark"><svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="#FFFFFF" stroke-width="1.5"/></svg></span>
      </div>
      <div class="trap-body">
        <div class="trap-chips">
          <span class="trap-chip active">--passWithNoTests</span>
          <span class="trap-chip">|| true</span>
          <span class="trap-chip">expect(true)</span>
          <span class="trap-chip">Lorem ipsum</span>
        </div>
        <div class="trap-cmd"><span>$</span>npx jest --passWithNoTests</div>
        <div class="trap-verdict">
          <div class="verdict-top">
            <span class="verdict-badge">DENIED · decision: "deny"</span>
            <span class="verdict-meta">66.06 ms</span>
          </div>
          <p class="verdict-msg">Anti-Testing Theater blocked before disk write.</p>
        </div>
      </div>
      <div class="statusbar statusbar-dark">
        <span>SRC/HOOKS/SCRIPTS/PRE_TOOL_GUARD.MJS</span>
        <span class="resize-hash resize-hash-dark"></span>
      </div>
    </article>

    <!-- Bottom-Right Paper Window: BENCH_TIER1.LOG -->
    <article class="win">
      <div class="titlebar">
        <span class="box"><svg width="10" height="10" viewBox="0 0 10 10"><line x1="2" y1="2" x2="8" y2="8" stroke="#09090B" stroke-width="1.5"/><line x1="8" y1="2" x2="2" y2="8" stroke="#09090B" stroke-width="1.5"/></svg></span>
        <span class="pill">BENCH_TIER1.LOG</span>
        <span class="box"><svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="#09090B" stroke-width="1.5"/></svg></span>
      </div>
      <div class="bench-body">
        <div class="bench-grid">
          <div class="stat-card">
            <span class="stat-val accent">11/11</span>
            <span class="stat-lbl">BLOCKED</span>
          </div>
          <div class="stat-card">
            <span class="stat-val">0/4</span>
            <span class="stat-lbl">FALSE POS</span>
          </div>
          <div class="stat-card">
            <span class="stat-val">70.4ms</span>
            <span class="stat-lbl">MEDIAN</span>
          </div>
        </div>
      </div>
      <div class="statusbar">
        <span>npm run bench · zero /model lock-in</span>
        <span class="resize-hash"></span>
      </div>
    </article>
  </div>
</body>
</html>`;
}

async function main() {
  const pkg = JSON.parse(fs.readFileSync(PKG_PATH, 'utf8'));
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1
    });

    await page.setContent(buildHtml(pkg.version), { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const fontsLoaded = await page.evaluate(() => ({
      pixelify: document.fonts.check('700 48px "Pixelify Sans"'),
      mono: document.fonts.check('700 16px "JetBrains Mono"'),
      sans: document.fonts.check('500 18px "Public Sans"')
    }));

    if (!fontsLoaded.pixelify || !fontsLoaded.mono) {
      throw new Error(`Required web fonts did not load cleanly: ${JSON.stringify(fontsLoaded)}`);
    }

    await page.screenshot({ path: OUTPUT_PATH, fullPage: false });
  } finally {
    await browser.close();
  }

  const info = readPngDimensions(OUTPUT_PATH);
  if (info.width !== 1200 || info.height !== 630) {
    throw new Error(`Expected 1200x630 PNG, got ${info.width}x${info.height}`);
  }
  console.log(`[site:og] Generated ${OUTPUT_PATH} (${info.width}x${info.height}, ${info.bytes} bytes)`);
}

main().catch((err) => {
  console.error('[site:og] Failed:', err.message);
  process.exit(1);
});
