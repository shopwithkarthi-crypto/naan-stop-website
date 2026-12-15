/**
 * Development-only asset pipeline.
 *
 * Reads the owner-supplied menu artwork in /assets-src and writes optimized,
 * web-ready files into /public/assets. Run with: npm run assets
 *
 * - Approved menu pages  -> WebP (full + thumbnail) and one downloadable PDF
 * - Logo                 -> cropped (artwork untouched) PNG + WebP + favicons
 * - Dish photographs     -> cropped from the original photo menu, responsive WebP
 *
 * Crop boxes are in source-pixel coordinates. If the source artwork changes,
 * re-check every box (see docs/media-credits.md).
 */
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { cutEmblem } from './emblem-cutout.mjs';

const root = path.resolve(import.meta.dirname, '..');
const SRC_FINAL = path.join(root, 'assets-src/menu-final');
const SRC_ORIG = path.join(root, 'assets-src/menu-original');
const OUT = path.join(root, 'public/assets');

const MENU_PAGES = [
  ['00_Front_Cover.png', 'menu-cover'],
  ['01_Page_1.png', 'menu-page-1'],
  ['02_Page_2.png', 'menu-page-2'],
  ['03_Page_3.png', 'menu-page-3'],
  ['04_Page_4.png', 'menu-page-4'],
  ['05_Page_5.png', 'menu-page-5'],
  ['06_Page_6.png', 'menu-allergy-notice'],
];

// [outputName, sourceDir, file, { left, top, width, height }]
const PHOTOS = [
  // Original photo menu (2550 x 3300)
  ['paneer-curry', SRC_ORIG, 'Page_1.png', { left: 95, top: 2025, width: 1150, height: 440 }],
  ['tandoor-naan', SRC_ORIG, 'Page_1.png', { left: 95, top: 2625, width: 1150, height: 470 }],
  ['masala-dosa-thali', SRC_ORIG, 'Page_1.png', { left: 1300, top: 2625, width: 1160, height: 470 }],
  ['tomato-soup', SRC_ORIG, 'Page_2.png', { left: 1310, top: 1955, width: 528, height: 392 }],
  ['veg-samosa', SRC_ORIG, 'Page_2.png', { left: 1878, top: 1955, width: 528, height: 392 }],
  ['chicken-tenders', SRC_ORIG, 'Page_2.png', { left: 1315, top: 2480, width: 1092, height: 400 }],
  ['paneer-tikka', SRC_ORIG, 'Page_3.png', { left: 1310, top: 995, width: 1095, height: 360 }],
  ['chili-chicken', SRC_ORIG, 'Page_3.png', { left: 145, top: 1940, width: 1095, height: 940 }],
  ['tandoori-chicken', SRC_ORIG, 'Page_3.png', { left: 1310, top: 2535, width: 525, height: 350 }],
  ['chicken-tikka', SRC_ORIG, 'Page_3.png', { left: 1878, top: 2535, width: 527, height: 350 }],
  ['chicken-dum-biryani', SRC_ORIG, 'Page_4.png', { left: 1312, top: 1725, width: 1095, height: 520 }],
  ['masala-dosa', SRC_ORIG, 'Page_4.png', { left: 1310, top: 2490, width: 528, height: 385 }],
  ['idly-vada', SRC_ORIG, 'Page_4.png', { left: 1878, top: 2490, width: 528, height: 385 }],
  ['chicken-curry', SRC_ORIG, 'Page_5.png', { left: 1936, top: 636, width: 472, height: 268 }],
  ['kadai-paneer', SRC_ORIG, 'Page_5.png', { left: 148, top: 2552, width: 522, height: 325 }],
  ['saag-paneer', SRC_ORIG, 'Page_5.png', { left: 716, top: 2552, width: 520, height: 325 }],
  ['hakka-noodles', SRC_ORIG, 'Page_6.png', { left: 144, top: 1334, width: 1096, height: 366 }],
  ['ice-cream', SRC_ORIG, 'Page_6.png', { left: 2092, top: 1504, width: 316, height: 620 }],
  ['mango-lassi', SRC_ORIG, 'Page_6.png', { left: 2092, top: 2258, width: 316, height: 615 }],
  // Final (consistent) menu (1103 x 1426) - lower resolution, used for dishes
  // that have no photograph in the original photo menu.
  ['chicken-65', SRC_FINAL, '02_Page_2.png', { left: 30, top: 965, width: 485, height: 225 }],
  ['paneer-butter-masala', SRC_FINAL, '04_Page_4.png', { left: 88, top: 1092, width: 296, height: 160 }],
  ['curry-sampler', SRC_FINAL, '04_Page_4.png', { left: 392, top: 1095, width: 270, height: 160 }],
  ['garlic-naan', SRC_FINAL, '04_Page_4.png', { left: 705, top: 1080, width: 355, height: 175 }],
  ['biryani-copper', SRC_FINAL, '03_Page_3.png', { left: 650, top: 835, width: 420, height: 415 }],
  ['spices', SRC_FINAL, '06_Page_6.png', { left: 120, top: 1150, width: 870, height: 150 }],
  ['gulab-jamun-rasmalai', SRC_FINAL, '05_Page_5.png', { left: 555, top: 595, width: 480, height: 175 }],
];

const ensure = (p) => mkdir(p, { recursive: true });

async function menuPages() {
  const dir = path.join(OUT, 'menu');
  await ensure(dir);
  const pdf = await PDFDocument.create();
  pdf.setTitle('Naan Stop - Indian Cuisine - Menu');
  for (const [file, name] of MENU_PAGES) {
    const src = path.join(SRC_FINAL, file);
    await sharp(src)
      .webp({ quality: 86 })
      .toFile(path.join(dir, `${name}.webp`));
    await sharp(src)
      .resize({ width: 420 })
      .webp({ quality: 78 })
      .toFile(path.join(dir, `${name}-thumb.webp`));
    const jpg = await sharp(src).jpeg({ quality: 90 }).toBuffer();
    const img = await pdf.embedJpg(jpg);
    const page = pdf.addPage([612, (612 * img.height) / img.width]);
    page.drawImage(img, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
  }
  await writeFile(path.join(dir, 'naan-stop-menu.pdf'), await pdf.save());
}

async function logos() {
  const dir = path.join(OUT, 'logos');
  await ensure(dir);
  // Mascot logo lock-up from the original photo menu cover (artwork unmodified, cropped only).
  const box = { left: 520, top: 320, width: 1560, height: 905 };
  const logo = sharp(path.join(SRC_ORIG, 'Page_1.png')).extract(box);
  await logo.clone().png({ compressionLevel: 9 }).toFile(path.join(dir, 'naan-stop-logo.png'));
  await logo
    .clone()
    .resize({ width: 640 })
    .webp({ quality: 88 })
    .toFile(path.join(dir, 'naan-stop-logo-640.webp'));
  await logo
    .clone()
    .resize({ width: 320 })
    .webp({ quality: 88 })
    .toFile(path.join(dir, 'naan-stop-logo-320.webp'));
  // Emblem from the final front cover.
  const emblem = sharp(path.join(SRC_FINAL, '00_Front_Cover.png')).extract({
    left: 268,
    top: 112,
    width: 500,
    height: 620,
  });
  await emblem.clone().webp({ quality: 90 }).toFile(path.join(dir, 'naan-stop-emblem.webp'));
  // The same emblem cut out on transparency, centred in a square (footer).
  await cutEmblem(path.join(SRC_FINAL, '00_Front_Cover.png'), path.join(dir, 'naan-stop-emblem-round.webp'));
  // Favicons + social image (mascot crop on its own cream background).
  const mascot = sharp(path.join(SRC_ORIG, 'Page_1.png')).extract({
    left: 540,
    top: 330,
    width: 720,
    height: 720,
  });
  await mascot
    .clone()
    .resize(512)
    .png()
    .toFile(path.join(OUT, '..', 'icon-512.png'));
  await mascot
    .clone()
    .resize(180)
    .png()
    .toFile(path.join(OUT, '..', 'apple-touch-icon.png'));
  await mascot
    .clone()
    .resize(48)
    .png()
    .toFile(path.join(OUT, '..', 'favicon.png'));
  const og = await sharp(path.join(SRC_ORIG, 'Page_1.png'))
    .extract({ left: 0, top: 0, width: 2550, height: 1339 })
    .resize(1200, 630)
    .jpeg({ quality: 84 })
    .toBuffer();
  await writeFile(path.join(OUT, 'og-image.jpg'), og);
}

async function photos() {
  const dir = path.join(OUT, 'images');
  await ensure(dir);
  for (const [name, srcDir, file, box] of PHOTOS) {
    const base = sharp(path.join(srcDir, file)).extract(box);
    const widths = box.width >= 1000 ? [640, 1280] : [box.width < 640 ? box.width : 640];
    for (const w of widths) {
      await base
        .clone()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(dir, `${name}-${w}.webp`));
    }
    // An enlarged version for full-bleed poster backgrounds.
    await base
      .clone()
      .resize({ width: 1600, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: 70 })
      .toFile(path.join(dir, `${name}-poster.webp`));
  }
}

await menuPages();
await logos();
await photos();
console.log('Assets written to public/assets');
