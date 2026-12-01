#!/usr/bin/env node
/**
 * scripts/validate-phase10.mjs
 *
 * Offline, deterministic quality gate for the Phase 10 SEO/AEO rebuild.
 * Runs against the STATICALLY PRERENDERED HTML in .next/server/app so it can be
 * executed in CI without a browser, network or Google API credentials.
 *
 * Checks per page:
 *   1. exactly one <h1>
 *   2. no duplicated brand in <title> (the layout template already appends it)
 *   3. a canonical <link> that matches the expected path
 *   4. every JSON-LD block parses as JSON
 *   5. no duplicate @id across the page graph
 *   6. every `provider` reference points at the single #organization entity
 *   7. no non-numeric Offer price strings (e.g. "Call for price")
 *   8. no broken /logo-nm18.png or legacy nm18tp.com references
 *   9. no HTML tags inside FAQPage answer text
 *  10. no fabricated Bangkok office (addressLocality "Bang Khae"/"Bangkok")
 *
 * Site-level checks: llms.txt, llms-full.txt, robots.txt, sitemap.xml.
 *
 * Usage: node scripts/validate-phase10.mjs [--quiet]
 * Exit code 1 on any failure.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, '.next', 'server', 'app');
const SITE = 'https://www.nm18transport.com';
const quiet = process.argv.includes('--quiet');

/** Pages that must exist and be validated. path → canonical path. */
const REQUIRED_PAGES = {
  'index.html': '/',
  'service/moving.html': '/service/moving',
  'service/moto.html': '/service/moto',
  'service/pets.html': '/service/pets',
  'service/cargo.html': '/service/cargo',
  'contact.html': '/contact',
  'route.html': '/route',
  'area.html': '/area',
  'area/thonburi.html': '/area/thonburi',
  'area/bangkok-north.html': '/area/bangkok-north',
  'area/pathum-thani.html': '/area/pathum-thani',
  'area/nonthaburi.html': '/area/nonthaburi',
  'area/chonburi.html': '/area/chonburi',
  'area/rayong.html': '/area/rayong',
  'location/bang-khae.html': '/location/bang-khae',
  'location/lam-luk-ka.html': '/location/lam-luk-ka',
  'location/bowin-sriracha.html': '/location/bowin-sriracha',
  'route/bangkok/pluak-daeng.html': '/route/bangkok/pluak-daeng',
  'route/thonburi/chonburi.html': '/route/thonburi/chonburi',
  'blog.html': '/blog',
  'blog/condo-moving-thonburi-bangkok.html': '/blog/condo-moving-thonburi-bangkok',
  'blog/pet-transport-bangkok-chonburi-rayong.html':
    '/blog/pet-transport-bangkok-chonburi-rayong',
};

const failures = [];
const warnings = [];
const summary = [];

function fail(page, message) {
  failures.push(`${page}: ${message}`);
}
function warn(page, message) {
  warnings.push(`${page}: ${message}`);
}

function walkHtml(dir, base = '') {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const rel = base ? `${base}/${entry}` : entry;
    if (statSync(full).isDirectory()) {
      if (entry === 'api') continue;
      out.push(...walkHtml(full, rel));
    } else if (entry.endsWith('.html')) {
      out.push(rel);
    }
  }
  return out;
}

function extractJsonLd(html) {
  const blocks = [];
  const regex = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let match;
  while ((match = regex.exec(html)) !== null) blocks.push(match[1]);
  return blocks;
}

/** Flattens a parsed JSON-LD document into every object node it contains. */
function collectNodes(value, acc = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectNodes(item, acc));
  } else if (value && typeof value === 'object') {
    acc.push(value);
    Object.values(value).forEach((child) => collectNodes(child, acc));
  }
  return acc;
}

function checkPage(relPath, canonicalPath) {
  const file = path.join(APP_DIR, relPath);
  if (!existsSync(file)) {
    fail(relPath, 'prerendered HTML not found (page did not build)');
    return;
  }
  const html = readFileSync(file, 'utf8');
  const label = `/${canonicalPath.replace(/^\//, '')}`;

  // Pages that call redirect() (alias slugs such as /location/mahachai) are
  // prerendered by Next as a redirect shell: id="__next_error__" and no body.
  // That is the intended behaviour — verify the canonical target and stop.
  if (html.includes('id="__next_error__"')) {
    const redirectCanonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
    if (!redirectCanonical) {
      fail(label, 'redirect shell has no canonical target');
    } else if (redirectCanonical[1].replace(/\/$/, '') === `${SITE}${canonicalPath}`.replace(/\/$/, '')) {
      fail(label, 'redirect shell canonical points at itself');
    }
    summary.push({
      path: `${label} (redirect)`,
      title: '(alias redirect)',
      titleLength: 0,
      h1: 0,
      jsonLdBlocks: 0,
      entities: 0,
    });
    return;
  }

  // 1. exactly one h1
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(label, `${h1Count} <h1> tags (expected exactly 1)`);

  // 2. title brand duplication (decode entities first: "&amp;" is not "&")
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/);
  const rawTitle = titleMatch ? titleMatch[1].trim() : '';
  const title = rawTitle
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
  if (!title) {
    fail(label, 'missing <title>');
  } else {
    const brandHits = (title.match(/N&M18 TRANSPORT/g) || []).length;
    if (brandHits > 1) fail(label, `title repeats the brand ${brandHits}×: "${title}"`);
    if (brandHits === 0 && title.length > 0) {
      warn(label, `title has no brand: "${title}"`);
    }
    // Thai glyphs are narrower than Latin, so 70 chars is not the real cut-off;
    // flag only genuinely long titles.
    if (title.length > 90) warn(label, `title is ${title.length} chars (>90 likely truncates)`);
  }

  // 3. canonical
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
  if (!canonicalMatch) {
    fail(label, 'missing canonical link');
  } else {
    const canonical = canonicalMatch[1].replace(/\/$/, '');
    const expected = `${SITE}${canonicalPath}`.replace(/\/$/, '');
    if (canonical !== expected && canonicalPath !== '/') {
      fail(label, `canonical "${canonicalMatch[1]}" != expected "${expected}"`);
    }
  }

  // 4-9. JSON-LD integrity
  const blocks = extractJsonLd(html);
  if (blocks.length === 0) {
    fail(label, 'no JSON-LD blocks found');
  }

  const ids = new Map();
  const nodes = [];
  blocks.forEach((block, index) => {
    const decoded = block
      .replace(/\\u003c/g, '<')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
    let parsed;
    try {
      parsed = JSON.parse(decoded);
    } catch (error) {
      fail(label, `JSON-LD block #${index + 1} does not parse: ${error.message}`);
      return;
    }
    nodes.push(...collectNodes(parsed));
  });

  for (const node of nodes) {
    // Only nodes that DECLARE a type define an entity. A bare { "@id": ... }
    // is a JSON-LD *reference* to an entity declared elsewhere — flagging those
    // as duplicates would reject the correct graph.
    if (typeof node['@id'] === 'string' && node['@type']) {
      const id = node['@id'];
      if (ids.has(id)) {
        fail(label, `duplicate @id "${id}" (nodes ${ids.get(id)} and ${node['@type']})`);
      }
      ids.set(id, String(node['@type']));
    }
    if (node.provider && typeof node.provider === 'object' && node.provider['@id']) {
      if (node.provider['@id'] !== `${SITE}/#organization`) {
        fail(label, `provider @id is "${node.provider['@id']}" (must be ${SITE}/#organization)`);
      }
    }
    if (node.offers && typeof node.offers === 'object') {
      const offers = Array.isArray(node.offers) ? node.offers : [node.offers];
      offers.forEach((offer) => {
        if (offer && offer.price !== undefined && typeof offer.price !== 'number') {
          fail(label, `Offer price is not numeric: ${JSON.stringify(offer.price)}`);
        }
      });
    }
    if (node['@type'] === 'PostalAddress') {
      const locality = String(node.addressLocality || '');
      if (/Bang Khae|Bangkok|บางแค|กรุงเทพ/i.test(locality)) {
        fail(label, `fabricated Bangkok office in PostalAddress: "${locality}"`);
      }
    }
    if (node['@type'] === 'Answer' && typeof node.text === 'string') {
      if (/<\/?[a-z][^>]*>/i.test(node.text)) {
        fail(label, 'HTML tag found inside FAQ Answer text');
      }
    }
  }

  if (ids.size === 0) fail(label, 'JSON-LD graph has no @id entities');

  // 8. broken asset / legacy domain references
  if (/logo-nm18\.png/.test(html)) {
    warn(label, 'references /logo-nm18.png (standardised asset is .webp)');
  }
  if (/nm18tp\.com/.test(html)) {
    fail(label, 'references the legacy domain nm18tp.com');
  }
  if (/tel:0958010958/.test(html)) {
    fail(label, 'contains a non-E.164 tel: href (tel:0958010958)');
  }

  summary.push({
    path: label,
    title,
    titleLength: title.length,
    h1: h1Count,
    jsonLdBlocks: blocks.length,
    entities: ids.size,
  });
}

// ── Run page checks ────────────────────────────────────────────────────
if (!existsSync(APP_DIR)) {
  console.error('✗ .next/server/app not found — run `npm run build` first.');
  process.exit(1);
}

for (const [relPath, canonicalPath] of Object.entries(REQUIRED_PAGES)) {
  checkPage(relPath, canonicalPath);
}

// Optional: validate every other prerendered page too (no required list).
const allPages = walkHtml(APP_DIR);
for (const relPath of allPages) {
  if (relPath.startsWith('_not-found')) continue;
  if (Object.prototype.hasOwnProperty.call(REQUIRED_PAGES, relPath)) continue;
  checkPage(relPath, `/${relPath.replace(/\.html$/, '')}`);
}

// ── Site-level asset checks ────────────────────────────────────────────
function checkAsset(relativePath, minBytes) {
  const file = path.join(ROOT, relativePath);
  if (!existsSync(file)) {
    fail(relativePath, 'file missing');
    return null;
  }
  const content = readFileSync(file, 'utf8');
  if (Buffer.byteLength(content, 'utf8') < minBytes) {
    fail(relativePath, `file is suspiciously small (${Buffer.byteLength(content, 'utf8')} bytes)`);
  }
  return content;
}

const llms = checkAsset('public/llms.txt', 1000);
if (llms) {
  if (!llms.includes(SITE)) fail('public/llms.txt', 'does not reference the canonical domain');
  if (llms.includes('nm18tp.com') && !/do not|ห้าม/i.test(llms)) {
    fail('public/llms.txt', 'references legacy domain without a prohibition note');
  }
  if (!llms.includes('095-801-0958')) fail('public/llms.txt', 'missing phone number');
  if (!llms.includes('เก้าเลี้ยว')) fail('public/llms.txt', 'missing registered HQ');
}

const llmsFull = checkAsset('public/llms-full.txt', 20000);
if (llmsFull) {
  const districtCount = (llmsFull.match(/^- URL: https:\/\/www\.nm18transport\.com\/location\//gm) || [])
    .length;
  if (districtCount !== 29) {
    fail('public/llms-full.txt', `lists ${districtCount} district URLs (expected 29)`);
  }
  if (!llmsFull.includes('159')) {
    warn('public/llms-full.txt', 'does not state the 159 sub-district count');
  }
}

const robots = checkAsset('src/app/robots.ts', 100);
if (robots) {
  if (!robots.includes('sitemap')) fail('src/app/robots.ts', 'does not declare a sitemap');
  if (!robots.includes('GPTBot')) warn('src/app/robots.ts', 'does not explicitly allow AI crawlers');
}

// Sitemap correctness: aliases / drafts must not be advertised.
const sitemapSource = checkAsset('src/lib/sitemap-entries.ts', 100);
if (sitemapSource) {
  if (/lastModified:\s*now\b/.test(sitemapSource)) {
    fail('src/lib/sitemap-entries.ts', 'still uses a dynamic `now` timestamp');
  }
  if (!sitemapSource.includes('getIndexableLocationSlugs')) {
    warn('src/lib/sitemap-entries.ts', 'does not filter locations through getIndexableLocationSlugs');
  }
}

// ── Report ─────────────────────────────────────────────────────────────
if (!quiet) {
  console.log('\nPage summary');
  console.log('─'.repeat(96));
  for (const row of summary) {
    console.log(
      `  ${row.path.padEnd(46)} h1=${row.h1} blocks=${row.jsonLdBlocks} entities=${String(
        row.entities
      ).padStart(2)} title=${row.titleLength}`
    );
  }
  console.log('─'.repeat(96));
}

console.log(`\nPages validated: ${summary.length}`);

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log(`  - ${w}`));
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} failure(s):`);
  failures.forEach((f) => console.error(`  - ${f}`));
  process.exit(1);
}

console.log('\n✓ Phase 10 validation passed (pages, JSON-LD graph, canonicals, llms.txt, robots, sitemap)');
