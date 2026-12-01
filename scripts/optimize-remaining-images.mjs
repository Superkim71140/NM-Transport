import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const results = [];

async function convertFile({ srcRel, dstRel, width, height, fit = 'inside', quality = 75 }) {
  const srcPath = path.join(ROOT, srcRel);
  const dstPath = path.join(ROOT, dstRel);
  const beforeStat = await fs.stat(srcPath);
  const buf = await fs.readFile(srcPath);

  const resizeOpts = height
    ? { width, height, fit, withoutEnlargement: true }
    : { width, withoutEnlargement: true };

  const outBuf = await sharp(buf)
    .rotate()
    .resize(resizeOpts)
    .webp({ quality, effort: 6 })
    .toBuffer();

  // If overwriting the same path, only replace if smaller
  if (srcPath === dstPath && outBuf.length >= beforeStat.size) {
    return;
  }

  await fs.mkdir(path.dirname(dstPath), { recursive: true });
  await fs.writeFile(dstPath, outBuf);
  results.push({
    src: srcRel,
    dst: dstRel,
    beforeKB: Number((beforeStat.size / 1024).toFixed(2)),
    afterKB: Number((outBuf.length / 1024).toFixed(2)),
    savedKB: Number(((beforeStat.size - outBuf.length) / 1024).toFixed(2)),
  });
}

async function main() {
  // 1. Homepage background PNGs -> lightweight WebP (< 60 KB)
  await convertFile({ srcRel: 'public/nm18backg.png', dstRel: 'public/nm18backg.webp', width: 1440, quality: 68 });
  await convertFile({ srcRel: 'public/nm18backg1.png', dstRel: 'public/nm18backg1.webp', width: 1440, quality: 68 });

  // 2. Pet service JPG -> SEO-named WebP (< 100 KB)
  await convertFile({
    srcRel: 'public/images/services/pet.jpg',
    dstRel: 'public/images/services/nm18-pet-taxi-service.webp',
    width: 960,
    quality: 64,
  });

  // 3. Review avatars (Thai filenames) -> clean ASCII SEO WebP (192x192, < 15 KB)
  for (let i = 1; i <= 4; i++) {
    await convertFile({
      srcRel: `public/images/reviews/ลูกค้ารีวิว ${i}.jpg`,
      dstRel: `public/images/reviews/nm18-customer-review-${i}.webp`,
      width: 192,
      height: 192,
      fit: 'cover',
      quality: 68,
    });
  }

  // 4. Re-compress nm18box.webp and oversized root service WebPs (> 150 KB)
  await convertFile({ srcRel: 'public/nm18box.webp', dstRel: 'public/nm18box.webp', width: 900, quality: 72 });
  for (const name of [
    'NM18-house-condo-moving-service.webp',
    'NM18-freight-cargo-chartered-truck.webp',
    'NM18-motorcycle-bigbike-transport.webp',
  ]) {
    const p = path.join(ROOT, 'public', name);
    const st = await fs.stat(p);
    if (st.size > 150 * 1024) {
      await convertFile({ srcRel: `public/${name}`, dstRel: `public/${name}`, width: 1200, quality: 72 });
    }
  }

  // 5. Re-compress any public/images/portfolio/*.webp > 150 KB down to < 120 KB
  const portDir = path.join(ROOT, 'public/images/portfolio');
  const entries = await fs.readdir(portDir);
  for (const name of entries) {
    if (!name.toLowerCase().endsWith('.webp')) continue;
    const rel = `public/images/portfolio/${name}`;
    const st = await fs.stat(path.join(ROOT, rel));
    if (st.size > 120 * 1024) {
      await convertFile({ srcRel: rel, dstRel: rel, width: 900, quality: 60 });
    }
  }

  const totalBefore = results.reduce((s, r) => s + r.beforeKB, 0);
  const totalAfter = results.reduce((s, r) => s + r.afterKB, 0);
  console.log(
    JSON.stringify(
      {
        convertedCount: results.length,
        totalBeforeKB: Number(totalBefore.toFixed(2)),
        totalAfterKB: Number(totalAfter.toFixed(2)),
        totalSavedKB: Number((totalBefore - totalAfter).toFixed(2)),
        files: results,
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
