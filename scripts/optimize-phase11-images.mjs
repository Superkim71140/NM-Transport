#!/usr/bin/env node
/**
 * scripts/optimize-phase11-images.mjs
 *
 * Converts and optimizes Phase 11 hero banners and 16 portfolio photos into
 * SEO-named, metadata-stripped WebP assets under public/images/hero/ and
 * public/images/portfolio/.
 *
 * Usage: node scripts/optimize-phase11-images.mjs
 */
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const HERO_DIR = path.join(ROOT, 'public', 'images', 'hero');
const PORTFOLIO_DIR = path.join(ROOT, 'public', 'images', 'portfolio');

mkdirSync(HERO_DIR, { recursive: true });
mkdirSync(PORTFOLIO_DIR, { recursive: true });

const HERO_JOBS = [
  {
    src: 'public/Thai cargo convoy across a wide landscape.png',
    dest: 'public/images/hero/nm18-enclosed-pickup-moving-hero-wide.webp',
    maxWidth: 1440,
    maxHeight: 1440,
    targetKb: 180,
    qualities: [74, 68, 62, 56, 50],
  },
  {
    src: 'public/n18back.webp',
    dest: 'public/images/hero/nm18-transport-nationwide-service-hero.webp',
    maxWidth: 1672,
    maxHeight: 1672,
    targetKb: 180,
    qualities: [80, 74, 68],
  },
];

const PORTFOLIO_JOBS = [
  {
    src: 'public/S__14549180.jpg',
    dest: 'public/images/portfolio/nm18-pallet-industrial-cargo-enclosed-pickup.webp',
  },
  {
    src: 'public/S__14549181.jpg',
    dest: 'public/images/portfolio/nm18-enclosed-pickup-house-moving-cargo.webp',
  },
  {
    src: 'public/S__14549182.jpg',
    dest: 'public/images/portfolio/nm18-multi-scooter-provincial-delivery.webp',
  },
  {
    src: 'public/S__14549183.jpg',
    dest: 'public/images/portfolio/nm18-multi-motorcycle-enclosed-transport.webp',
    cropBottomPx: 165, // Remove bottom phone watermark bar
  },
  {
    src: 'public/S__14549184.jpg',
    dest: 'public/images/portfolio/nm18-narrow-alley-motorcycle-pickup-bangkok.webp',
  },
  {
    src: 'public/S__14549185.jpg',
    dest: 'public/images/portfolio/nm18-multi-truck-wrapped-scooter-fleet.webp',
  },
  {
    src: 'public/S__14549186.jpg',
    dest: 'public/images/portfolio/nm18-bikeshop-multi-motorcycle-charter.webp',
  },
  {
    src: 'public/S__14549187.jpg',
    dest: 'public/images/portfolio/nm18-forklift-cable-reel-factory-cargo.webp',
  },
  {
    src: 'public/S__14549188.jpg',
    dest: 'public/images/portfolio/nm18-multi-truck-industrial-drum-convoy.webp',
  },
  {
    src: 'public/S__14549189.jpg',
    dest: 'public/images/portfolio/nm18-wooden-crate-machinery-enclosed-pickup.webp',
  },
  {
    src: 'public/S__14549191.jpg',
    dest: 'public/images/portfolio/nm18-night-sidecar-motorcycle-delivery.webp',
  },
  {
    src: 'public/S__14549192.jpg',
    dest: 'public/images/portfolio/nm18-forklift-drum-loading-enclosed-pickup.webp',
  },
  {
    src: 'public/S__14549193.jpg',
    dest: 'public/images/portfolio/nm18-night-service-24h-moving-truck.webp',
  },
  {
    src: 'public/S__14549194.jpg',
    dest: 'public/images/portfolio/nm18-team-trolley-house-moving-loading.webp',
  },
  {
    src: 'public/S__14549195.jpg',
    dest: 'public/images/portfolio/nm18-sidecar-motorcycle-transport-thailand.webp',
  },
  {
    src: 'public/S__14549196.jpg',
    dest: 'public/images/portfolio/nm18-vespa-scooter-door-to-door-delivery.webp',
  },
];

async function runJob(job, defaultMaxDim, defaultTargetKb) {
  const srcPath = path.join(ROOT, job.src);
  const destPath = path.join(ROOT, job.dest);
  if (!existsSync(srcPath)) {
    throw new Error(`Missing source file: ${job.src}`);
  }

  const beforeBytes = statSync(srcPath).size;
  const maxW = job.maxWidth ?? defaultMaxDim;
  const maxH = job.maxHeight ?? defaultMaxDim;
  const targetBytes = (job.targetKb ?? defaultTargetKb) * 1024;
  const qualities = job.qualities ?? [76, 70, 64, 58, 52];

  let chosenBuffer = null;
  for (const quality of qualities) {
    let pipeline = sharp(srcPath).rotate();
    if (job.cropBottomPx) {
      const meta = await pipeline.metadata();
      if (meta.width && meta.height && meta.height > job.cropBottomPx + 200) {
        pipeline = pipeline.extract({
          left: 0,
          top: 0,
          width: meta.width,
          height: meta.height - job.cropBottomPx,
        });
      }
    }

    const buf = await pipeline
      .resize({ width: maxW, height: maxH, fit: 'inside', withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();

    chosenBuffer = buf;
    if (buf.length <= targetBytes) break;
  }

  await sharp(chosenBuffer).toFile(destPath);

  const afterBytes = statSync(destPath).size;
  const afterMeta = await sharp(destPath).metadata();
  const savingsPct = (((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1);

  return {
    src: job.src,
    dest: job.dest,
    dims: `${afterMeta.width}x${afterMeta.height}`,
    beforeKb: (beforeBytes / 1024).toFixed(1),
    afterKb: (afterBytes / 1024).toFixed(1),
    savingsPct,
  };
}

const results = [];
for (const job of HERO_JOBS) {
  results.push({ type: 'HERO', ...(await runJob(job, 1600, 180)) });
}
for (const job of PORTFOLIO_JOBS) {
  results.push({ type: 'PORTFOLIO', ...(await runJob(job, 1000, 120)) });
}

console.log('\nPhase 11 Image Optimization Summary');
console.log('─'.repeat(110));
for (const r of results) {
  console.log(
    `${r.type.padEnd(9)} | ${path.basename(r.src).padEnd(42)} -> ${path.basename(r.dest).padEnd(48)} | ${r.dims.padEnd(9)} | ${r.beforeKb.padStart(6)} KB -> ${r.afterKb.padStart(5)} KB (-${r.savingsPct}%)`
  );
}
console.log('─'.repeat(110));

const oversizedHero = results.filter((r) => r.type === 'HERO' && Number(r.afterKb) >= 200);
const oversizedPortfolio = results.filter((r) => r.type === 'PORTFOLIO' && Number(r.afterKb) >= 150);
if (oversizedHero.length || oversizedPortfolio.length) {
  console.error('✗ Some optimized images exceeded size budget:', { oversizedHero, oversizedPortfolio });
  process.exit(1);
}
console.log(`✓ Optimized ${results.length} images cleanly within size budgets (Hero < 200 KB, Portfolio < 150 KB).`);
