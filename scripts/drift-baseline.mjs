#!/usr/bin/env node
/**
 * scripts/drift-baseline.mjs
 *
 * Captures the Phase 10 SEO baseline for drift monitoring.
 *
 * WHY THIS EXISTS (and why claude-seo's drift_baseline.py is not used here):
 * `claude-seo-main/scripts/drift_baseline.py` shells out to fetch_page.py, which
 * writes its payload to the literal path `/dev/stdout`. On Windows that path does
 * not exist, so the tool aborts before recording anything:
 *   FileNotFoundError: [Errno 2] No such file or directory: '/dev/stdout'
 * Rather than patching a vendored third-party script, this produces the same
 * class of artefact natively: one JSON snapshot per URL with the fields the
 * comparison rules care about, diffable between releases.
 *
 * Usage:
 *   node scripts/drift-baseline.mjs                 # against http://127.0.0.1:3311
 *   node scripts/drift-baseline.mjs --base https://www.nm18transport.com
 *   node scripts/drift-baseline.mjs --out reports/phase10/drift-baseline.json
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const index = args.indexOf(name);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};

const BASE = getArg('--base', 'http://127.0.0.1:3311');
const OUT = path.resolve(process.cwd(), getArg('--out', 'reports/phase10/drift-baseline.json'));

const PAGES = [
  '/',
  '/service/moving',
  '/service/moto',
  '/service/pets',
  '/contact',
  '/works',
  '/route',
  '/route/bangkok/pluak-daeng',
  '/route/bangkok/bowin-sriracha',
  '/route/thonburi/chonburi',
  '/route/thonburi/rayong',
  '/area',
  '/area/thonburi',
  '/area/bangkok-north',
  '/area/pathum-thani',
  '/area/nonthaburi',
  '/area/chonburi',
  '/area/rayong',
  '/location/bang-khae',
  '/location/lam-luk-ka',
  '/location/bowin-sriracha',
  '/location/phasi-charoen',
  '/blog/condo-moving-thonburi-bangkok',
  '/blog/pet-transport-bangkok-chonburi-rayong',
];

const SITE_ONLY = ['/llms.txt', '/llms-full.txt', '/robots.txt', '/sitemap.xml'];

function countMatches(value, regex) {
  return (value.match(regex) || []).length;
}

function analyse(html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/);
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
  const descriptionMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/);

  const jsonLdBlocks = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((m) => m[1]);

  const types = new Set();
  let parseErrors = 0;
  for (const block of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(block.replace(/\\u003c/g, '<').replace(/&quot;/g, '"'));
      const walk = (value) => {
        if (Array.isArray(value)) return value.forEach(walk);
        if (value && typeof value === 'object') {
          const type = value['@type'];
          if (typeof type === 'string') types.add(type);
          else if (Array.isArray(type)) type.forEach((t) => types.add(String(t)));
          Object.values(value).forEach(walk);
        }
      };
      walk(parsed);
    } catch {
      parseErrors += 1;
    }
  }

  // Rough visible-text size: strip tags/scripts, collapse whitespace.
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return {
    title: titleMatch ? titleMatch[1].trim() : null,
    titleLength: titleMatch ? titleMatch[1].trim().length : 0,
    descriptionLength: descriptionMatch ? descriptionMatch[1].length : 0,
    canonical: canonicalMatch ? canonicalMatch[1] : null,
    h1Count: countMatches(html, /<h1[\s>]/g),
    h2Count: countMatches(html, /<h2[\s>]/g),
    jsonLdBlocks: jsonLdBlocks.length,
    jsonLdParseErrors: parseErrors,
    schemaTypes: Array.from(types).sort(),
    reviewTextInHtml: /ลูกค้าผู้ใช้บริการจริง/.test(html),
    htmlBytes: Buffer.byteLength(html, 'utf8'),
    visibleTextChars: text.length,
    legacyDomainReferences: countMatches(html, /nm18tp\.com/g),
    nonE164TelLinks: countMatches(html, /tel:0958010958/g),
  };
}

async function fetchText(url) {
  const response = await fetch(url, { redirect: 'manual' });
  const body = response.status >= 300 && response.status < 400 ? '' : await response.text();
  return { status: response.status, location: response.headers.get('location'), body };
}

const snapshot = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  tool: 'scripts/drift-baseline.mjs (claude-seo drift_baseline.py is non-functional on Windows: /dev/stdout)',
  pages: {},
  siteFiles: {},
};

for (const pageUrl of PAGES) {
  try {
    const { status, location, body } = await fetchText(`${BASE}${pageUrl}`);
    if (status >= 300 && status < 400) {
      snapshot.pages[pageUrl] = { status, redirectTo: location };
      continue;
    }
    snapshot.pages[pageUrl] = { status, ...analyse(body) };
  } catch (error) {
    snapshot.pages[pageUrl] = { status: 'error', error: String(error.message || error) };
  }
}

for (const fileUrl of SITE_ONLY) {
  try {
    const { status, body } = await fetchText(`${BASE}${fileUrl}`);
    snapshot.siteFiles[fileUrl] = {
      status,
      bytes: Buffer.byteLength(body, 'utf8'),
      ok: status === 200 && body.length > 0,
    };
    if (fileUrl === '/sitemap.xml') {
      snapshot.siteFiles[fileUrl].urlCount = countMatches(body, /<loc>/g);
      snapshot.siteFiles[fileUrl].uniqueUrls = new Set(
        [...body.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
      ).size;
    }
  } catch (error) {
    snapshot.siteFiles[fileUrl] = { status: 'error', error: String(error.message || error) };
  }
}

writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');

const pages = Object.entries(snapshot.pages);
const failing = pages.filter(([, value]) => value.status !== 200);
const badH1 = pages.filter(([, value]) => value.h1Count !== undefined && value.h1Count !== 1);
const badSchema = pages.filter(([, value]) => value.jsonLdParseErrors > 0);
const missingReviews = pages.filter(([, value]) => value.reviewTextInHtml === false);

console.log(`✓ baseline written: ${path.relative(process.cwd(), OUT)}`);
console.log(`  pages captured: ${pages.length}`);
console.log(`  non-200: ${failing.length}${failing.length ? ` → ${failing.map(([k]) => k).join(', ')}` : ''}`);
console.log(`  pages without exactly 1 <h1>: ${badH1.length}${badH1.length ? ` → ${badH1.map(([k]) => k).join(', ')}` : ''}`);
console.log(`  pages with JSON-LD parse errors: ${badSchema.length}`);
console.log(`  pages missing SSR review text: ${missingReviews.length} (expected: pages without the reviews block)`);
console.log(
  `  sitemap urls: ${snapshot.siteFiles['/sitemap.xml']?.urlCount ?? 'n/a'} (unique ${
    snapshot.siteFiles['/sitemap.xml']?.uniqueUrls ?? 'n/a'
  })`
);

if (failing.length || badH1.length || badSchema.length) {
  process.exitCode = 1;
}
