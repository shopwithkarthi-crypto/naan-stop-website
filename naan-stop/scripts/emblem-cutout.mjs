/**
 * Cut the round Naan Stop emblem out of the printed menu's front cover, on a
 * transparent background and centred in a square, so it sits cleanly on any
 * colour (used in the footer). The artwork itself is not altered: only the cream
 * page background, the page's red frame and the decorations around the emblem
 * are removed.
 *
 *   node scripts/emblem-cutout.mjs [cover image] [output.webp]
 *
 * Defaults: public/assets/menu/menu-cover.webp → public/assets/logos/naan-stop-emblem-round.webp
 * (prepare-assets.mjs calls cutEmblem() with the original PNG cover.)
 *
 * How: within a generous outline of the emblem (its ring, the chef's hat and the
 * rolling pin), the cream background is flood-filled from the outline's edge and
 * made transparent; everything outside the outline is dropped.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Emblem geometry on the 1103 × 1426 front cover (pixels).
const RING = { cx: 552, cy: 434, rx: 300, ry: 316 };
const HAT = { left: 588, top: 108, right: 800, bottom: 270 };
const PIN = { left: 262, top: 536, right: 832, bottom: 634 };
const BOX = { left: 229, top: 106, size: 650 }; // square crop around hat top → ring bottom, pin end → pin end
// The cover's red frame curves down to just above the hat's right side: cut along this line.
const FRAME_CUT = (x, y) => x > 700 && y < 114 + (x - 712) * 0.278;
const OUT_SIZE = 640;

const inOutline = (x, y) => {
  if (FRAME_CUT(x, y)) return false;
  const dx = (x - RING.cx) / RING.rx;
  const dy = (y - RING.cy) / RING.ry;
  if (dx * dx + dy * dy <= 1) return true;
  const inRect = (r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  return inRect(HAT) || inRect(PIN);
};

export async function cutEmblem(input, output) {
  const { data, info } = await sharp(input)
    .extract({ left: BOX.left, top: BOX.top, width: BOX.size, height: BOX.size })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];

  // Keep mask: 1 inside the emblem outline.
  const keep = new Uint8Array(W * H);
  for (let y = 0; y < H; y += 1)
    for (let x = 0; x < W; x += 1) keep[y * W + x] = inOutline(x + BOX.left, y + BOX.top) ? 1 : 0;

  // Page background = light, low-saturation cream (and the faint palace silhouettes).
  const isBackground = (i) => {
    const [r, g, b] = px(i);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return max > 210 && min > 110 && max - min < 140;
  };

  // Flood-fill the background from every kept pixel that touches the outline's edge.
  const bg = new Uint8Array(W * H);
  const queue = new Int32Array(W * H);
  let head = 0;
  let tail = 0;
  for (let y = 0; y < H; y += 1)
    for (let x = 0; x < W; x += 1) {
      const i = y * W + x;
      if (!keep[i]) continue;
      const edge =
        x === 0 ||
        y === 0 ||
        x === W - 1 ||
        y === H - 1 ||
        !keep[i - 1] ||
        !keep[i + 1] ||
        !keep[i - W] ||
        !keep[i + W];
      if (edge && isBackground(i)) {
        bg[i] = 1;
        queue[tail++] = i;
      }
    }
  while (head < tail) {
    const i = queue[head++];
    const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j < 0 || j >= W * H || bg[j] || !keep[j] || !isBackground(j)) continue;
      bg[j] = 1;
      queue[tail++] = j;
    }
  }

  let alpha = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i += 1) alpha[i] = keep[i] && !bg[i] ? 255 : 0;
  // Shrink the cut by one pixel to drop the pale glow the cover paints around the emblem.
  const eroded = Buffer.alloc(W * H);
  for (let y = 1; y < H - 1; y += 1)
    for (let x = 1; x < W - 1; x += 1) {
      const i = y * W + x;
      eroded[i] = alpha[i] && alpha[i - 1] && alpha[i + 1] && alpha[i - W] && alpha[i + W] ? 255 : 0;
    }
  alpha = eroded;
  // Soften the cut edge by a fraction of a pixel.
  const softAlpha = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } })
    .blur(0.6)
    .extractChannel(0)
    .raw()
    .toBuffer();

  await sharp(data, { raw: { width: W, height: H, channels: 3 } })
    .joinChannel(softAlpha, { raw: { width: W, height: H, channels: 1 } })
    .resize(OUT_SIZE, OUT_SIZE)
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(output);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const input = process.argv[2] ?? 'public/assets/menu/menu-cover.webp';
  const output = process.argv[3] ?? 'public/assets/logos/naan-stop-emblem-round.webp';
  await cutEmblem(input, output);
  console.log(`wrote ${output}`);
}
