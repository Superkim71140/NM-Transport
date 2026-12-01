/**
 * Generates the canonical 1200x630 OpenGraph / social-share images used by
 * metadata, Twitter cards and JSON-LD.
 *
 * Every declared OG image is produced at exactly 1200x630 so the width/height
 * declared in metadata is truthful (previously 1477x1108, 984x1252 and 2000x2000
 * source photos were being announced as 1200x630).
 *
 * Sources are the client's own verified portfolio photos.
 * Output: public/images/og/*.jpg
 *
 * Run: node scripts/generate-og-image.mjs
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'og');
const WIDTH = 1200;
const HEIGHT = 630;

/** @type {{file: string, source: string, label: string, sub: string}[]} */
const TARGETS = [
  {
    file: 'nm18-transport-og-1200x630.jpg',
    source: 'public/images/portfolio/S__2531437.webp',
    label: 'N&M18 TRANSPORT',
    sub: 'Enclosed Pickup & 4-Wheel Moving Service  ·  095-801-0958',
  },
  {
    file: 'nm18-moving-og-1200x630.jpg',
    source: 'public/images/portfolio/S__2531437.webp',
    label: 'Home / Condo / Dorm Moving',
    sub: 'Enclosed pickup truck with movers  ·  from 1,000 THB  ·  095-801-0958',
  },
  {
    file: 'nm18-moto-og-1200x630.jpg',
    source: 'public/images/portfolio/S__17556169.webp',
    label: 'Motorcycle & Big Bike Transport',
    sub: 'Wheel chock + 4-point tie-down, door-to-door  ·  095-801-0958',
  },
  {
    file: 'nm18-pet-taxi-og-1200x630.jpg',
    // pet.jpg is a multi-photo collage; at 16:9 it reads as noise. This verified
    // portfolio frame shows the pet crate + supplies loaded inside the enclosed
    // truck, which is the actual service being sold.
    source: 'public/images/portfolio/S__2531423.webp',
    label: 'Pet Taxi  ·  รับส่งสัตว์เลี้ยง',
    sub: 'Climate-managed enclosed van, Bangkok to Chonburi & Rayong  ·  095-801-0958',
  },
  {
    file: 'nm18-cargo-og-1200x630.jpg',
    source: 'public/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp',
    label: 'Factory Cargo & Pallet Transport',
    sub: 'Direct enclosed pickup dispatch to Amata, Bowin & Rayong  ·  095-801-0958',
  },
];

function overlay(label, sub) {
  const safeLabel = label.replace(/&/g, '&amp;');
  const safeSub = sub.replace(/&/g, '&amp;');
  return Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#050A14" stop-opacity="0.93"/>
      <stop offset="58%" stop-color="#050A14" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#050A14" stop-opacity="0.30"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FF4500"/>
      <stop offset="100%" stop-color="#FF6B35"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#shade)"/>
  <rect x="0" y="0" width="${WIDTH}" height="9" fill="url(#bar)"/>
  <rect x="0" y="${HEIGHT - 112}" width="${WIDTH}" height="112" fill="#050A14" fill-opacity="0.88"/>
  <rect x="64" y="${HEIGHT - 112}" width="6" height="112" fill="url(#bar)"/>
  <text x="94" y="${HEIGHT - 62}" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="800" fill="#FFFFFF">${safeLabel}</text>
  <text x="94" y="${HEIGHT - 26}" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#B0B8C4">${safeSub}</text>
  <text x="70" y="72" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="800" fill="#FF6B35">N&amp;M18 TRANSPORT</text>
  <text x="70" y="104" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="#E2E8F0">www.nm18transport.com</text>
</svg>
`);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  for (const target of TARGETS) {
    const dest = path.join(OUT_DIR, target.file);
    await sharp(path.join(ROOT, target.source))
      .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
      .composite([{ input: overlay(target.label, target.sub), top: 0, left: 0 }])
      .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(dest);

    const meta = await sharp(dest).metadata();
    console.log(
      `  · ${path.relative(ROOT, dest)} <- ${path.relative(ROOT, target.source)} (${meta.width}x${meta.height})`
    );
  }

  console.log(`✓ generated ${TARGETS.length} OG images at ${WIDTH}x${HEIGHT}`);
}

main().catch((error) => {
  console.error('OG image generation failed:', error);
  process.exitCode = 1;
});
