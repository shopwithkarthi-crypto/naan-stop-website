# Cinematic shot list – Naan Stop

Status: **not generated yet.** The site currently shows approved menu photographs as posters,
with a slow CSS camera drift. Nothing in this list has consumed Higgsfield credits.

Exception: scene 01 (homepage hero) now plays licensed stock footage of bread cooking over open
charcoal (Pexels #28040295, see `docs/media-credits.md`), full-bleed behind the headline. The brief below
is kept in case it is replaced with a generated or restaurant-filmed clip: deliver a 16:9 master, plus a
9:16 version for phones (`<id>-portrait.mp4`), with the action in the centre and darker, quieter areas
at the top and bottom where the headline and buttons sit.

## Before generating (required)

1. Sign in: `higgsfield auth login`
2. Check the balance: `higgsfield account credits` (or the Higgsfield `balance` tool)
3. Pick a model: `higgsfield model list --video`. Prefer Cinema Studio or another
   image-to-video model so each clip starts from an approved reference still.
4. Quote **every** clip before running it: `higgsfield generate cost <model> --prompt "…" --image <upload_id> …`
5. Fill in the cost table below, add it up, and get the restaurant's written approval for the total.
6. Generate during development only. Never call Higgsfield from the website.

## Global look (applies to every scene)

> Premium restaurant advertising, photorealistic food textures, warm amber key light,
> dark charcoal and deep burgundy background, copper and brass serving vessels,
> shallow depth of field, controlled slow camera movement, subtle natural steam,
> rich natural color, realistic food physics. No text, no logos, no hands with
> distorted fingers, no warped utensils, no unrealistic liquid motion.

Negative prompt: `text, watermark, logo, letters, distorted cutlery, extra fingers, melting food, plastic look, oversaturated, cartoon`

Delivery for each scene: 16:9 master at 1920×1080 or larger, 24 fps, no audio. Make an optional 4:5 or 9:16
portrait version for the hero (scene 01) and finale (scene 08).

## Scenes

| #   | Scene id                     | Used in                     | Duration | Reference still (upload first)               |
| --- | ---------------------------- | --------------------------- | -------- | -------------------------------------------- |
| 01  | `scene-01-grand-opening`     | Home hero (Chapter 01)      | 6–8 s    | `tandoor-naan` + `chicken-dum-biryani` crops |
| 02  | `scene-02-art-of-naan`       | Chapter 03, scroll-scrubbed | 5–7 s    | `garlic-naan`                                |
| 03  | `scene-03-magic-of-spices`   | Chapter 04 band             | 5–7 s    | `spices`                                     |
| 04  | `scene-04-signature-curries` | Our Story / spare           | 5–7 s    | `paneer-butter-masala`                       |
| 05  | `scene-05-biryani`           | Chapter 02 arch             | 5–7 s    | `biryani-copper`                             |
| 06  | `scene-06-tandoori-grill`    | Spare / Signature page      | 5–7 s    | `chicken-tikka`                              |
| 07  | `scene-07-south-indian`      | Spare / Our Story           | 5–7 s    | `masala-dosa-thali`                          |
| 08  | `scene-08-grand-finale`      | Chapter 07 finale           | 6–8 s    | `paneer-curry`, `tandoor-naan`               |

### 01 · The grand opening

A dark cinematic dining table set with freshly baked naan, butter chicken, aromatic biryani and tandoori
dishes in traditional hammered-copper bowls. Slow push-in from a low three-quarter angle, soft steam rising,
warm golden light raking across the table, luxurious restaurant atmosphere, background falling into
burgundy shadow.

### 02 · The art of naan

Extreme macro close-up inside a traditional clay tandoor: a naan stretched on the hot clay wall, bubbling
and blistering golden with small charred spots, subtle flames glowing below. Cut to melted butter being brushed
over freshly baked garlic naan sprinkled with chopped garlic and coriander. Slow macro slide.
_Tip: keep the camera move linear; this clip is scrubbed by scroll position._

### 03 · The magic of spices

Small mounds of cumin, coriander seed, turmeric, green cardamom and dried red chili on a dark slate surface.
Spices fall gently in slow motion, dust catching dramatic side light. Locked-off camera with a very slight
drift.

### 04 · Signature curries

Close-up of rich paneer butter masala in a copper kadai. A thin stream of cream is drizzled in a spiral,
then fresh coriander leaves land on top. Slow 30° orbit, premium food-commercial lighting.

### 05 · Biryani experience

A copper handi of chicken dum biryani. The lid lifts slowly to reveal long-grain basmati and fried onions
as natural steam rises. Controlled push-in, dramatic reveal.

### 06 · Tandoori grill

Marinated tandoori chicken on skewers over glowing charcoal, gentle smoke and a few sparks, juices
sizzling. Close-up, warm firelight, slow lateral move.

### 07 · South Indian flavors

Dosa batter spread in a spiral on a hot cast-iron griddle, edges crisping golden. Transition to a plated
crispy masala dosa with sambar and coconut and tomato chutneys on a banana leaf. Smooth, warm natural light.

### 08 · The grand finale

An elegant Indian feast: naan, biryani, curries, tandoori appetizers, gulab jamun and mango lassi across a
long dark table with copper and brass vessels. Slow overhead-to-three-quarter pull-back revealing the
whole table. **No branding in the video.** The site overlays the logo and headline in HTML.

## Cost estimate (fill in with `higgsfield generate cost` before approval)

| Scene     | Model | Duration | Resolution | Variants     | Credits (quoted) |
| --------- | ----- | -------- | ---------- | ------------ | ---------------- |
| 01        |       | 8 s      | 1080p      | 2 + portrait |                  |
| 02        |       | 6 s      | 1080p      | 2            |                  |
| 03        |       | 6 s      | 1080p      | 2            |                  |
| 04        |       | 6 s      | 1080p      | 2            |                  |
| 05        |       | 6 s      | 1080p      | 2            |                  |
| 06        |       | 6 s      | 1080p      | 2            |                  |
| 07        |       | 6 s      | 1080p      | 2            |                  |
| 08        |       | 8 s      | 1080p      | 2 + portrait |                  |
| **Total** |       |          |            |              |                  |

## After approval

1. Download the approved clips into `assets-src/videos/` using the scene ids above.
2. `npm run videos` (needs FFmpeg) writes web versions to `public/assets/videos` and posters to `public/assets/posters`.
3. Set `video` and `poster` for the scene in `src/config/media.js`.
4. Record each clip in `docs/media-credits.md` as **AI-generated promotional footage**.
