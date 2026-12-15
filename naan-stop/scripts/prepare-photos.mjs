/**
 * High-resolution photography pipeline.
 *
 * Source: openly licensed originals in assets-src/photos/ (see docs/media-credits.md
 * and src/data/photos.js for photographer + licence of each file).
 * Output: public/assets/photos/<name>-<width>.webp at 640 / 1280 / 1920 / 2560 px
 * (never upscaled), plus a manifest with dimensions and a dominant colour that the
 * <Photo> component uses as a placeholder while the image loads.
 *
 * Crops are fractions of the original: [left, top, width, height].
 *
 * The manifest is merged, not rebuilt: photos whose source file is missing keep
 * their existing entry, so you can add or replace a single photo without
 * having every original on disk. Pass names to process only those:
 *   npm run photos -- tandoor-puff bread-basket
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-src/photos';
const OUT = 'public/assets/photos';
const WIDTHS = [640, 1280, 1920, 2560];

export const CROPS = {
  'tandoor-flame': [0.08, 0.21, 0.84, 0.66],
  'tandoor-coals': [0, 0.04, 1, 0.96],
  'tandoor-glow': [0.25, 0, 0.5333, 1],
  'naan-pull': [0, 0, 1, 1],
  'naan-onion': [0.02, 0.03, 0.96, 0.94],
  'naan-herb': [0.06, 0.04, 0.88, 0.92],
  'naan-platter': [0, 0.04, 1, 0.82],
  'spice-dabba': [0, 0, 1, 1],
  'spice-tins': [0, 0, 1, 1],
  'spice-market': [0, 0, 1, 1],
  samosa: [0.04, 0.12, 0.92, 0.84],
  'tandoori-chicken': [0, 0, 1, 1],
  'tandoori-leg': [0, 0, 1, 1],
  'curry-cream': [0, 0.1, 1, 0.75],
  'kadai-paneer': [0, 0, 1, 1],
  'paneer-handi': [0, 0, 1, 1],
  'dal-bucket': [0, 0, 1, 0.8],
  'paneer-naan': [0.36, 0, 0.64, 1],
  'gulab-jamun': [0, 0, 1, 1],
  'festive-sweets': [0, 0, 1, 1],
  biryani: [0, 0, 1, 1],
  'biryani-egg': [0, 0, 1, 1],
  'masala-dosa': [0, 0, 1, 1],
  'chicken-curry': [0, 0.1, 1, 0.8],
  'chicken-65': [0, 0, 1, 1],
  'dal-tadka': [0, 0, 1, 1],
  'tandoor-puff': [0, 0.06, 1, 0.6],
  'bread-basket': [0, 0.04, 0.88, 0.92],
  'garlic-naan-plate': [0, 0, 1, 1],
};

/** Mirrored left-to-right, to put the subject on the side away from the text. */
const MIRROR = new Set(['tandoor-puff']);

/** Colour corrections for sources shot under coloured light: [R, G, B] channel gains. */
const GRADE = {
  'naan-herb': [1.04, 1.0, 0.8],
};

const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');

const MANIFEST = 'src/data/photo-manifest.json';
const only = process.argv.slice(2);

fs.mkdirSync(OUT, { recursive: true });
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};

for (const [name, [l, t, w, h]] of Object.entries(CROPS)) {
  if (only.length && !only.includes(name)) continue;
  const file = path.join(SRC, `${name}.jpg`);
  if (!fs.existsSync(file)) {
    console.warn(`skip ${name}: ${file} missing${manifest[name] ? ' (keeping existing entry)' : ''}`);
    continue;
  }
  const base = sharp(file).rotate();
  const meta = await base.metadata();
  const [W, H] = (meta.orientation || 1) >= 5 ? [meta.height, meta.width] : [meta.width, meta.height];
  const box = {
    left: Math.round(l * W),
    top: Math.round(t * H),
    width: Math.round(w * W),
    height: Math.round(h * H),
  };
  let pipe = sharp(file).rotate().extract(box);
  if (MIRROR.has(name)) pipe = pipe.flop();
  if (GRADE[name]) {
    const [r, g, b] = GRADE[name];
    pipe = pipe.recomb([
      [r, 0, 0],
      [0, g, 0],
      [0, 0, b],
    ]);
  }
  const cropped = await pipe.toBuffer();
  const widths = WIDTHS.filter((x) => x <= box.width);
  if (widths.at(-1) !== box.width && box.width < 2560) widths.push(box.width);
  for (const width of widths) {
    await sharp(cropped)
      .resize({ width, kernel: 'lanczos3' })
      .sharpen({ sigma: width <= 1280 ? 0.6 : 0.4 })
      .webp({ quality: width >= 1920 ? 78 : 82, effort: 5, smartSubsample: true })
      .toFile(path.join(OUT, `${name}-${width}.webp`));
  }
  const { dominant } = await sharp(cropped).stats();
  manifest[name] = { w: widths, ratio: +(box.width / box.height).toFixed(4), color: hex(dominant) };
  console.log(name, box.width + 'x' + box.height, widths.join('/'));
}

// Keep the manifest in CROPS order, dropping entries for photos no longer listed.
const ordered = Object.fromEntries(
  Object.keys(CROPS)
    .filter((k) => manifest[k])
    .map((k) => [k, manifest[k]]),
);
fs.writeFileSync(MANIFEST, JSON.stringify(ordered, null, 2) + '\n');
console.log(`manifest: ${Object.keys(ordered).length} photos`);
