#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SEMVER_REGEX = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

export const VERSION_TARGETS = [
  'src/plugin/plugin.json',
  'src/opencode/package.json'
];

const SITE_HTML_TARGET = 'site/index.html';

const DOCS_URL =
  'https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-version-sync';

const SITE_HTML_PATTERNS = [
  /(<meta\s+name="description"\s+content="SAN AI Harness v)([^"\s]+)/,
  /(href="styles\.css\?v=)([^"]+)/,
  /(<span\s+class="version-chip">v)([^<]+)(<\/span>)/,
  /(<div\s+class="footer-name">san<span class="accent-us">_<\/span>ai<span class="accent-us">_<\/span>harness v)([^<]+)(<\/div>)/,
  /(src="app\.js\?v=)([^"]+)/
];

/**
 * Synchronizes or verifies version tokens inside site/index.html when present.
 */
function syncSiteHtml(targetVersion, checkOnly) {
  const destPath = path.join(ROOT_DIR, SITE_HTML_TARGET);
  if (!fs.existsSync(destPath)) {
    return { issues: 0, updated: 0, synced: 0 };
  }

  const originalHtml = fs.readFileSync(destPath, 'utf8');
  if (checkOnly) {
    let htmlIssues = 0;
    for (const pattern of SITE_HTML_PATTERNS) {
      const match = originalHtml.match(pattern);
      if (!match) {
        console.error(`[sync-version] Pattern not found in ${SITE_HTML_TARGET} (${pattern}).`);
        htmlIssues++;
      } else if (match[2] !== targetVersion) {
        console.error(
          `[sync-version] Drift detected: ${SITE_HTML_TARGET} ("${match[2]}") != package.json ("${targetVersion}"). Run "node scripts/sync-version.mjs".`
        );
        htmlIssues++;
      }
    }
    return htmlIssues > 0
      ? { issues: htmlIssues, updated: 0, synced: 0 }
      : { issues: 0, updated: 0, synced: 1 };
  }

  let updatedHtml = originalHtml;
  let htmlIssues = 0;
  for (const pattern of SITE_HTML_PATTERNS) {
    const match = updatedHtml.match(pattern);
    if (!match) {
      console.error(`[sync-version] Pattern not found in ${SITE_HTML_TARGET} (${pattern}).`);
      htmlIssues++;
      continue;
    }
    updatedHtml = updatedHtml.replace(
      pattern,
      () => `${match[1]}${targetVersion}${match[3] || ''}`
    );
  }

  if (htmlIssues > 0) {
    return { issues: htmlIssues, updated: 0, synced: 0 };
  }

  if (updatedHtml !== originalHtml) {
    fs.writeFileSync(destPath, updatedHtml, 'utf8');
    return { issues: 0, updated: 1, synced: 0 };
  }
  return { issues: 0, updated: 0, synced: 1 };
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const tagArg = args.find((arg) => arg.startsWith('--tag='));
  const tagValue = tagArg ? tagArg.slice('--tag='.length).trim() : null;

  const rootPkgPath = path.join(ROOT_DIR, 'package.json');
  if (!fs.existsSync(rootPkgPath)) {
    console.error('[ERR_VERSION_SYNC] package.json not found at repository root.');
    console.error('-> Fix: Run this command from the san_ai_harness repository root.');
    console.error(`-> Docs: ${DOCS_URL}`);
    process.exit(1);
  }

  const rootPkg = readJson(rootPkgPath);
  const targetVersion = typeof rootPkg.version === 'string' ? rootPkg.version.trim() : '';

  if (!SEMVER_REGEX.test(targetVersion)) {
    console.error(`[ERR_VERSION_SYNC] Invalid SemVer version in package.json: "${targetVersion}"`);
    console.error('-> Fix: Set a valid SemVer string in package.json "version".');
    console.error(`-> Docs: ${DOCS_URL}`);
    process.exit(1);
  }

  let issues = 0;
  let updated = 0;
  let synced = 0;

  if (tagArg !== undefined) {
    const expectedTag = `v${targetVersion}`;
    if (!tagValue || tagValue !== expectedTag) {
      console.error(`[sync-version] Tag mismatch: received "${tagValue || ''}", expected "${expectedTag}".`);
      issues++;
    }
  }

  for (const relTarget of VERSION_TARGETS) {
    const destPath = path.join(ROOT_DIR, relTarget);
    if (!fs.existsSync(destPath)) {
      console.error(`[sync-version] Missing target manifest: ${relTarget}`);
      issues++;
      continue;
    }

    let manifest;
    try {
      manifest = readJson(destPath);
    } catch (err) {
      console.error(`[sync-version] Invalid JSON in ${relTarget}: ${err.message}`);
      issues++;
      continue;
    }

    const currentVersion = typeof manifest.version === 'string' ? manifest.version.trim() : '';

    if (checkOnly) {
      if (currentVersion !== targetVersion) {
        console.error(
          `[sync-version] Drift detected: ${relTarget} ("${currentVersion}") != package.json ("${targetVersion}"). Run "node scripts/sync-version.mjs".`
        );
        issues++;
      } else {
        synced++;
      }
      continue;
    }

    if (currentVersion !== targetVersion) {
      manifest.version = targetVersion;
      fs.writeFileSync(destPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
      updated++;
    } else {
      synced++;
    }
  }

  const siteResult = syncSiteHtml(targetVersion, checkOnly);
  issues += siteResult.issues;
  updated += siteResult.updated;
  synced += siteResult.synced;

  if (checkOnly) {
    if (issues > 0) {
      console.error(`[ERR_VERSION_SYNC] FAILED: ${issues} version consistency error(s) detected.`);
      console.error('-> Fix: Run "node scripts/sync-version.mjs" and verify tags match package.json.');
      console.error(`-> Docs: ${DOCS_URL}`);
      process.exit(1);
    }
    const tagMsg = tagValue ? ` & tag ${tagValue}` : '';
    console.log(`[sync-version] OK: package.json (${targetVersion})${tagMsg} aligned across ${synced} manifest(s).`);
    process.exit(0);
  }

  if (issues > 0) {
    console.error(`[ERR_VERSION_SYNC] Completed with ${issues} error(s).`);
    console.error('-> Fix: Inspect missing manifests or mismatched HTML version patterns.');
    console.error(`-> Docs: ${DOCS_URL}`);
    process.exit(1);
  }

  console.log(
    `[sync-version] Version ${targetVersion} synchronized (${updated} updated, ${synced} already aligned).`
  );
}

main();
