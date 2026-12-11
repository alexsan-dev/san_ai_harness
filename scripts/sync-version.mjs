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
    console.error('[sync-version] package.json introuvable à la racine.');
    process.exit(1);
  }

  const rootPkg = readJson(rootPkgPath);
  const targetVersion = typeof rootPkg.version === 'string' ? rootPkg.version.trim() : '';

  if (!SEMVER_REGEX.test(targetVersion)) {
    console.error(`[sync-version] Version SemVer invalide dans package.json : "${targetVersion}"`);
    process.exit(1);
  }

  let issues = 0;
  let updated = 0;
  let synced = 0;

  if (tagArg !== undefined) {
    const expectedTag = `v${targetVersion}`;
    if (!tagValue || tagValue !== expectedTag) {
      console.error(`[sync-version] Tag désaligné : reçu "${tagValue || ''}", attendu "${expectedTag}".`);
      issues++;
    }
  }

  for (const relTarget of VERSION_TARGETS) {
    const destPath = path.join(ROOT_DIR, relTarget);
    if (!fs.existsSync(destPath)) {
      console.error(`[sync-version] Manifest cible manquant : ${relTarget}`);
      issues++;
      continue;
    }

    let manifest;
    try {
      manifest = readJson(destPath);
    } catch (err) {
      console.error(`[sync-version] JSON invalide dans ${relTarget} : ${err.message}`);
      issues++;
      continue;
    }

    const currentVersion = typeof manifest.version === 'string' ? manifest.version.trim() : '';

    if (checkOnly) {
      if (currentVersion !== targetVersion) {
        console.error(
          `[sync-version] Divergence détectée : ${relTarget} ("${currentVersion}") != package.json ("${targetVersion}"). Lancez "node scripts/sync-version.mjs".`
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

  if (checkOnly) {
    if (issues > 0) {
      console.error(`[sync-version] ÉCHEC : ${issues} erreur(s) de cohérence de version détectée(s).`);
      process.exit(1);
    }
    const tagMsg = tagValue ? ` & tag ${tagValue}` : '';
    console.log(`[sync-version] OK : package.json (${targetVersion})${tagMsg} aligné sur ${synced} manifest(s).`);
    process.exit(0);
  }

  if (issues > 0) {
    console.error(`[sync-version] Terminé avec ${issues} erreur(s).`);
    process.exit(1);
  }

  console.log(
    `[sync-version] Version ${targetVersion} synchronisée (${updated} mis à jour, ${synced} déjà aligné(s)).`
  );
}

main();
