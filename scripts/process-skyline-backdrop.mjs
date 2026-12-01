import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const INPUT_PATH = path.resolve('public', 'Airy Bangkok skyline backdrop.webp');
const OUTPUT_DIR = path.resolve('public', 'images', 'backgrounds');
const OUTPUT_PATH = path.join(OUTPUT_DIR, 'nm18-bangkok-skyline-dark-backdrop.webp');

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const { data, info } = await sharp(INPUT_PATH)
    .resize({ width: 1920, withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);

  // Cool ice-blue (#93c5fd) at top -> slate (#cbd5e1) near horizon, with subtle bottom fade
  const topColor = [147, 197, 253];
  const bottomColor = [203, 213, 225];

  for (let y = 0; y < height; y++) {
    const vNorm = height > 1 ? y / (height - 1) : 0;
    // Subtle vertical fade near the very bottom edge (last 10%) so it blends into #050a14
    const bottomFade = vNorm > 0.9 ? clamp((1 - vNorm) / 0.1, 0, 1) : 1;

    const rTint = Math.round(topColor[0] + (bottomColor[0] - topColor[0]) * vNorm);
    const gTint = Math.round(topColor[1] + (bottomColor[1] - topColor[1]) * vNorm);
    const bTint = Math.round(topColor[2] + (bottomColor[2] - topColor[2]) * vNorm);

    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const srcAlpha = channels === 4 ? data[idx + 3] / 255 : 1;

      // Rec. 709 luminance
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      let alpha = 0;
      if (lum < 248) {
        alpha = clamp((250 - lum) * 2.4, 0, 255) * srcAlpha * bottomFade;
      }

      const outIdx = (y * width + x) * 4;
      out[outIdx] = rTint;
      out[outIdx + 1] = gTint;
      out[outIdx + 2] = bTint;
      out[outIdx + 3] = Math.round(clamp(alpha, 0, 255));
    }
  }

  await sharp(out, {
    raw: { width, height, channels: 4 },
  })
    .webp({ quality: 72, alphaQuality: 82, effort: 6 })
    .toFile(OUTPUT_PATH);

  const meta = await sharp(OUTPUT_PATH).metadata();
  const stat = await fs.stat(OUTPUT_PATH);

  console.log(
    JSON.stringify(
      {
        output: path.relative(process.cwd(), OUTPUT_PATH).replace(/\\/g, '/'),
        width: meta.width,
        height: meta.height,
        hasAlpha: meta.hasAlpha,
        sizeBytes: stat.size,
        sizeKB: Number((stat.size / 1024).toFixed(2)),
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
