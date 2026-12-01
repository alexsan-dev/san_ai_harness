#!/usr/bin/env node

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SHARED_DIR = path.join(ROOT_DIR, 'src', 'shared', 'scripts');

export const SHARED_SCRIPTS = {
  'export_png.mjs': [
    'src/skills/san_designer/scripts/export_png.mjs',
    'src/skills/san_exporter/scripts/export_png.mjs'
  ],
  'archive_roadmap.sh': [
    'src/skills/san_planner/scripts/archive_roadmap.sh',
    'src/skills/san_doc_keeper/scripts/archive_roadmap.sh'
  ],
  'svg_to_png.mjs': [
    'src/skills/san_init/scripts/svg_to_png.mjs',
    'src/skills/san_exporter/scripts/svg_to_png.mjs'
  ],
  'verify_tracking_and_seo.sh': [
    'src/skills/san_growth_expert/scripts/verify_tracking_and_seo.sh',
    'src/skills/san_store_legal_expert/scripts/verify_tracking_and_seo.sh'
  ]
};

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function main() {
  const checkOnly = process.argv.includes('--check');
  let issues = 0;
  let synced = 0;

  for (const [sourceName, targets] of Object.entries(SHARED_SCRIPTS)) {
    const srcPath = path.join(SHARED_DIR, sourceName);
    if (!fs.existsSync(srcPath)) {
      console.error(`[sync-shared] Source manquante : ${path.relative(ROOT_DIR, srcPath)}`);
      issues++;
      continue;
    }

    const srcHash = sha256(srcPath);

    for (const relTarget of targets) {
      const destPath = path.join(ROOT_DIR, relTarget);
      if (checkOnly) {
        if (!fs.existsSync(destPath)) {
          console.error(`[sync-shared] Cible manquante : ${relTarget} (exécutez "npm run sync")`);
          issues++;
          continue;
        }
        const destHash = sha256(destPath);
        if (destHash !== srcHash) {
          console.error(`[sync-shared] Divergence détectée : ${relTarget} != src/shared/scripts/${sourceName} (exécutez "npm run sync")`);
          issues++;
        } else {
          synced++;
        }
      } else {
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.copyFileSync(srcPath, destPath);
        try {
          fs.chmodSync(destPath, 0o755);
        } catch {}
        synced++;
      }
    }
  }

  if (checkOnly) {
    if (issues > 0) {
      console.error(`[sync-shared] ÉCHEC : ${issues} divergence(s) détectée(s). Lancez "npm run sync" pour resynchroniser.`);
      process.exit(1);
    }
    console.log(`[sync-shared] OK : ${synced} cibles synchronisées avec src/shared/scripts/.`);
    process.exit(0);
  }

  if (issues > 0) {
    console.error(`[sync-shared] Terminé avec ${issues} erreur(s).`);
    process.exit(1);
  }
  console.log(`[sync-shared] ${synced} cibles synchronisées et rendues exécutables depuis src/shared/scripts/.`);
}

main();
