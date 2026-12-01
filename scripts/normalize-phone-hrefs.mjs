#!/usr/bin/env node
/**
 * scripts/normalize-phone-hrefs.mjs
 *
 * Rewrites every click-to-call link to the E.164 form required by the NAP
 * standard: tel:+66958010958 (not the national tel:0958010958).
 *
 * Pure ASCII in / ASCII out, so no Thai text is touched and no BOM is written.
 * Idempotent. Run: node scripts/normalize-phone-hrefs.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'src');
const FROM = 'href="tel:0958010958"';
const TO = 'href="tel:+66958010958"';

const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(tsx?|jsx?)$/.test(entry)) files.push(full);
  }
})(ROOT);

let changedFiles = 0;
let replacements = 0;

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  if (!source.includes(FROM)) continue;
  const occurrences = source.split(FROM).length - 1;
  writeFileSync(file, source.split(FROM).join(TO), 'utf8');
  changedFiles += 1;
  replacements += occurrences;
  console.log(`  · ${path.relative(process.cwd(), file)} (${occurrences})`);
}

console.log(`✓ normalized ${replacements} tel: href(s) across ${changedFiles} file(s)`);
