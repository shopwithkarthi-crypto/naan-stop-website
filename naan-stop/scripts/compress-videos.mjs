/**
 * Development-only: compress approved cinematic videos for the web with FFmpeg.
 *
 *   1. Put approved masters in assets-src/videos/, named after the scene id, e.g.
 *        scene-01-grand-opening.mp4
 *        scene-01-grand-opening-portrait.mp4   (optional 9:16 / 4:5 version)
 *   2. Run: npm run videos
 *   3. Set `video` and `poster` for the scene in src/config/media.js.
 *
 * Output (public/assets/videos, public/assets/posters):
 *   <id>.mp4           H.264, up to 1920px wide (never upscaled), CRF 24 capped at 3.5 Mbps, no audio, faststart
 *   <id>.webm          VP9, up to 1920px wide (never upscaled), CRF 34 capped at 3 Mbps, no audio
 *   <id>-portrait.mp4  H.264, 1080px wide (if a portrait master exists)
 *   <id>.webp          poster frame taken at 0.5 s
 *
 * Requires ffmpeg on PATH (https://ffmpeg.org/download.html, or `winget install ffmpeg`).
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const SRC = path.join(root, 'assets-src/videos');
const OUT_V = path.join(root, 'public/assets/videos');
const OUT_P = path.join(root, 'public/assets/posters');

const ffmpeg = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });
if (ffmpeg.error || ffmpeg.status !== 0) {
  console.error('ffmpeg was not found on PATH. Install it, then run `npm run videos` again.');
  process.exit(1);
}
if (!existsSync(SRC)) {
  console.error(`No source folder: ${SRC}. Add approved video masters there first.`);
  process.exit(1);
}
mkdirSync(OUT_V, { recursive: true });
mkdirSync(OUT_P, { recursive: true });

const run = (args) =>
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...args], { stdio: 'inherit' });

for (const file of readdirSync(SRC).filter((f) => /\.(mp4|mov|webm)$/i.test(f))) {
  const input = path.join(SRC, file);
  const id = file.replace(/\.(mp4|mov|webm)$/i, '');
  const portrait = id.endsWith('-portrait');
  const width = portrait ? 1080 : 1920;
  console.log(`→ ${id}`);
  run([
    '-i',
    input,
    '-an',
    '-vf',
    `scale='min(${width},iw)':-2:flags=lanczos`,
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    '24',
    // Cap the peak bitrate so detail-heavy footage (fire, steam) stays light enough for a hero.
    '-maxrate',
    '3500k',
    '-bufsize',
    '7000k',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    path.join(OUT_V, `${id}.mp4`),
  ]);
  if (!portrait) {
    run([
      '-i',
      input,
      '-an',
      '-vf',
      `scale='min(${width},iw)':-2:flags=lanczos`,
      '-c:v',
      'libvpx-vp9',
      // Constrained quality: CRF 34, never above ~3 Mbps.
      '-b:v',
      '3000k',
      '-crf',
      '34',
      '-row-mt',
      '1',
      path.join(OUT_V, `${id}.webm`),
    ]);
    run([
      '-ss',
      '0.5',
      '-i',
      input,
      '-frames:v',
      '1',
      '-vf',
      "scale='min(1920,iw)':-2",
      '-c:v',
      'libwebp',
      '-quality',
      '80',
      path.join(OUT_P, `${id}.webp`),
    ]);
  }
}
console.log('Done. Now reference the files in src/config/media.js.');
