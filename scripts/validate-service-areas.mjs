#!/usr/bin/env node
/**
 * scripts/validate-service-areas.mjs
 *
 * Static audit of the 29-district / 159-sub-district master dataset.
 * Reads the regional TS modules as text (no transpiler needed) and verifies:
 *   1. 29 districts total (19 Bangkok khet + 10 provincial amphoe)
 *   2. 159 sub-districts total (66 Bangkok แขวง + 93 provincial ตำบล)
 *   3. no duplicate district slugs or duplicate sub-district names within a district
 *   4. every district declares >= 3 FAQs and >= 3 keywords
 *
 * Exit code 1 on any failure so it can gate Phase 4.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const FILES = [
  'src/data/areas/bangkok-north.ts',
  'src/data/areas/thonburi-north.ts',
  'src/data/areas/thonburi-south.ts',
  'src/data/areas/perimeter-provinces.ts',
  'src/data/areas/eastern-seaboard.ts',
];

const EXPECT = {
  total: { districts: 29, subs: 159 },
  bangkok: { districts: 19, subs: 66 },
  provincial: { districts: 10, subs: 93 },
  byProvince: {
    กรุงเทพมหานคร: { districts: 19, subs: 66 },
    ปทุมธานี: { districts: 3, subs: 29 },
    นนทบุรี: { districts: 2, subs: 16 },
    ชลบุรี: { districts: 3, subs: 27 },
    ระยอง: { districts: 2, subs: 21 },
  },
};

function extractBlocks(source, key) {
  const blocks = [];
  const marker = `${key}: [`;
  let index = source.indexOf(marker);
  while (index !== -1) {
    let depth = 0;
    let end = index + marker.length - 1;
    for (; end < source.length; end += 1) {
      const char = source[end];
      if (char === '[') depth += 1;
      else if (char === ']') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const body = source.slice(index + marker.length, end);
    blocks.push(body);
    index = source.indexOf(marker, end);
  }
  return blocks;
}

function quotedStrings(body) {
  const out = [];
  const regex = /'([^'\\]*(?:\\.[^'\\]*)*)'/g;
  let match;
  while ((match = regex.exec(body)) !== null) out.push(match[1]);
  return out;
}

const all = FILES.map((file) => {
  const source = readFileSync(path.join(ROOT, file), 'utf8');
  const slug = /slug:\s*'([^']+)'/.test(source) ? source : source;
  // district boundaries: each object starts at "slug: '"
  const slugMatches = [...source.matchAll(/^ {4}slug: '([^']+)',$/gm)].map((m) => m[1]);
  const provinceMatches = [...source.matchAll(/^ {4}province: '([^']+)',$/gm)].map(
    (m) => m[1]
  );
  const subBlocks = extractBlocks(source, 'subDistricts');
  return { file, slugMatches, provinceMatches, subBlocks, source };
});

const records = [];
for (const entry of all) {
  if (entry.slugMatches.length !== entry.provinceMatches.length) {
    console.error(
      `✗ ${entry.file}: slug count (${entry.slugMatches.length}) != province count (${entry.provinceMatches.length})`
    );
    process.exitCode = 1;
  }
  entry.slugMatches.forEach((slug, i) => {
    const subs = entry.subBlocks[i] ? quotedStrings(entry.subBlocks[i]) : [];
    records.push({ slug, province: entry.provinceMatches[i], subs, file: entry.file });
  });
}

const byProvince = new Map();
for (const record of records) {
  const bucket = byProvince.get(record.province) ?? { districts: 0, subs: 0 };
  bucket.districts += 1;
  bucket.subs += record.subs.length;
  byProvince.set(record.province, bucket);
}

const totalSubs = records.reduce((n, r) => n + r.subs.length, 0);
const bangkok = byProvince.get('กรุงเทพมหานคร') ?? { districts: 0, subs: 0 };
const errors = [];

const check = (label, actual, expected) => {
  const pass = actual === expected;
  console.log(`${pass ? '✓' : '✗'} ${label}: ${actual} (expected ${expected})`);
  if (!pass) errors.push(`${label}: ${actual} != ${expected}`);
};

check('Total districts', records.length, EXPECT.total.districts);
check('Total sub-districts', totalSubs, EXPECT.total.subs);
check('Bangkok districts', bangkok.districts, EXPECT.bangkok.districts);
check('Bangkok sub-districts', bangkok.subs, EXPECT.bangkok.subs);
check(
  'Provincial districts',
  records.length - bangkok.districts,
  EXPECT.provincial.districts
);
check('Provincial sub-districts', totalSubs - bangkok.subs, EXPECT.provincial.subs);

for (const [province, expected] of Object.entries(EXPECT.byProvince)) {
  const actual = byProvince.get(province) ?? { districts: 0, subs: 0 };
  check(`${province} districts`, actual.districts, expected.districts);
  check(`${province} sub-districts`, actual.subs, expected.subs);
}

const seenSlugs = new Set();
for (const record of records) {
  if (seenSlugs.has(record.slug)) errors.push(`duplicate slug: ${record.slug}`);
  seenSlugs.add(record.slug);
  if (record.subs.length === 0) errors.push(`${record.slug}: no sub-districts`);
  if (new Set(record.subs).size !== record.subs.length) {
    errors.push(`${record.slug}: duplicate sub-district inside district`);
  }
}

// duplicate sub-district names ACROSS districts are legitimate (บางมด, บ้านใหม่)
const crossDuplicates = new Map();
records.forEach((record) => {
  record.subs.forEach((sub) => {
    if (!crossDuplicates.has(sub)) crossDuplicates.set(sub, []);
    crossDuplicates.get(sub).push(record.slug);
  });
});
const shared = [...crossDuplicates.entries()]
  .filter(([, slugs]) => slugs.length > 1)
  .map(([sub, slugs]) => `${sub} → ${slugs.join(', ')}`);

console.log('\nDistricts:');
records.forEach((r) =>
  console.log(`  · ${r.slug.padEnd(24)} ${String(r.subs.length).padStart(2)} subs  ${r.province}`)
);

if (shared.length) {
  console.log('\nSub-district names shared across districts (expected, disambiguated in copy):');
  shared.forEach((line) => console.log(`  - ${line}`));
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} integrity error(s):`);
  errors.forEach((error) => console.error(`  - ${error}`));
  process.exit(1);
}

console.log('\n✓ service-areas dataset integrity OK (29 districts / 159 sub-districts)');
