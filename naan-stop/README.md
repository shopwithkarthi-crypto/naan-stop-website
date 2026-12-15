# Naan Stop – Indian Cuisine · website

Cinematic restaurant website for Naan Stop, 7205 S Broadway Ave #300, Tyler, TX 75703.
React 19 + Vite, Tailwind CSS 4, GSAP ScrollTrigger, Lenis, Motion, Lucide, React Router. Frontend only;
all restaurant and menu content lives in plain JavaScript files.

## Local setup

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env      # set VITE_SITE_URL to the real domain
npm run dev               # http://localhost:5173
npm run build             # production build in dist/ (+ sitemap.xml, robots.txt)
npm run preview           # serve the production build
npm run lint              # ESLint
npm run format            # Prettier
```

## Project map

```
public/assets/        logos/, images/, menu/ (page images + PDF), videos/, posters/
scripts/              prepare-assets.mjs (crops + WebP + PDF), compress-videos.mjs (FFmpeg)
src/data/menu.js        ← THE MENU (single source of truth)
src/data/restaurant.js  ← address, phone, WhatsApp, hours, social links (null = hidden)
src/data/catering.js    ← catering & special orders wording (homepage chapter 07 + /catering)
src/data/testimonials.js ← real guest reviews (homepage chapter 08; hidden until added)
src/data/allergens.js   ← approved allergy notice wording
src/data/gallery.js     ← gallery photos and categories
src/config/media.js     ← cinematic scenes: video + poster per scene
src/config/routes.js    ← pages, titles, meta descriptions (also drives the sitemap)
src/sections/           homepage chapters 01–09
src/pages/              Home, Our Story, Menu, Signature Dishes, Catering, Gallery, Allergy, Contact, 404
src/components/         common/, layout/, cinematic/, menu/, gallery/
docs/                   cinematic-shotlist.md, media-credits.md, menu-verification.md
```

## Updating the menu

1. Edit `src/data/menu.js`. Each dish is
   `item('Name', 'Description', '$0.00', { spice, chefSpecial, mustTry, image })`.
   Type names, descriptions and prices **exactly** as on the printed menu.
   - `spice`: number of chili icons on the printed menu (1 Mild, 2 Medium, 3 Spicy)
   - `chefSpecial` / `mustTry`: only when the printed menu shows the badge
   - `diet` comes from the section (Vegetarian / Non-Vegetarian). Set `diet: 'veg'` on an individual dish
     only when the restaurant confirms it.
2. If the printed menu changes, replace the PNGs in `assets-src/menu-final/` (same file names) and run
   `npm run assets` to regenerate the page images and the downloadable PDF.
3. Signature dishes are listed in `SIGNATURE_DISHES` at the bottom of `menu.js`.
4. Open items needing the owner's confirmation are listed in `docs/menu-verification.md`.

## Publishing contact details

Fill in `src/data/restaurant.js`. Every field left `null` (or `[]`) is hidden, along with its button. Once
filled in, these switch on automatically:

| Field                                 | Turns on                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------ |
| `phone`                               | Click to call (navbar drawer, mobile action bar, contact page, footer, finale) |
| `mapsUrl`                             | Get directions                                                                 |
| `mapEmbedUrl`                         | Google Map on the contact page                                                 |
| `orderOnline` `{ provider, url }`     | Order online                                                                   |
| `reservations` `{ provider, url }`    | Reserve a table (also replaces "View menu" in the navbar)                      |
| `whatsapp`                            | Floating WhatsApp button, drawer, contact page, footer, catering CTAs          |
| `reviewsUrl`                          | "Read more reviews or leave your own" link under the testimonials              |
| `hours`, `address`, `email`, `social` | Contact page, footer and Restaurant JSON-LD                                    |

In development, the contact page lists which fields are still missing. The list never appears in production.

## Adding guest reviews

Paste real reviews into `TESTIMONIALS` in `src/data/testimonials.js` (quote exactly as written, the name the
guest posted under, where it was posted, and optionally the star rating and dish). The home page shows up to
six. While the list is empty the section is hidden on the live site; `npm run dev` shows labelled sample cards
so the layout can be checked. Don't add invented or reworded reviews.

## Media replacement

**High-resolution photography.** The homepage, signature dishes and cinematic fallbacks use openly
licensed photographs from Wikimedia Commons (CC0 / CC BY / CC BY-SA). They're registered in
`src/data/photos.js`, with photographer, licence and source for each. Originals live in
`assets-src/photos/<key>.jpg` and aren't committed. `npm run photos` (`scripts/prepare-photos.mjs`) crops
them and writes 640/1280/1920/2560 px WebP files to `public/assets/photos/`, plus
`src/data/photo-manifest.json` (widths, aspect, placeholder colour). Use them with `<Photo name="…" />`.
Attribution is published at `/photo-credits`, and the licence requires that page to stay online while the
photos are used. To swap in the restaurant's own photography:

1. Save it as `assets-src/photos/<key>.jpg`, using the same key.
2. Adjust the crop in `CROPS` if needed.
3. Update the entry's `credit` in `photos.js`.
4. Run `npm run photos`.

**Menu-artwork photos.** Crop boxes for the menu images are in `scripts/prepare-assets.mjs`. To use a new photo, put it in
`assets-src/`, add an entry to `PHOTOS`, run `npm run assets`, and register the key in `IMAGES`
(`src/data/menu.js`) with its widths and alt text. Record the source in `docs/media-credits.md`.

**Logo.** Logos are cropped from the menu artwork. When the master logo files arrive, replace
`public/assets/logos/*` with files of the same names (or update `LOGO` in `src/config/site.js`).

**Cinematic videos.** Each homepage chapter reads its scene from `src/config/media.js`. Until `video` is set,
the scene's high-resolution `photo` is shown with a slow camera drift.

1. Follow `docs/cinematic-shotlist.md` (prompts, quoting costs, approval). Generate with Higgsfield during
   development only. The site never calls Higgsfield and holds no API keys.
2. Save approved masters as `assets-src/videos/<scene-id>.mp4` (optional `<scene-id>-portrait.mp4`).
3. `npm run videos` (needs FFmpeg on PATH) writes MP4 + WebM + a poster.
4. In `src/config/media.js` set, for example:
   ```js
   video: {
     webm: '/assets/videos/scene-01-grand-opening.webm',
     mp4: '/assets/videos/scene-01-grand-opening.mp4',
     portraitMp4: '/assets/videos/scene-01-grand-opening-portrait.mp4',
   },
   poster: '/assets/posters/scene-01-grand-opening.webp',
   ```

Videos always autoplay muted and inline, load only near the viewport, and pause when scrolled away. They're
replaced by the poster for visitors with reduced motion, Save-Data or a 2G/3G connection. Scene 02 is
scrubbed by scroll position in Chapter 03.

## Deploying to Vercel

1. Push this folder to a Git repository (`assets-src/` is git-ignored on purpose).
2. In Vercel, choose **Add New → Project** and import the repo. The framework is detected as Vite;
   `vercel.json` sets the build command, output directory, SPA rewrites and cache headers.
3. Add the environment variable `VITE_SITE_URL` = your production URL, e.g. `https://www.naanstop.com`
   (used for canonical links, Open Graph URLs, sitemap.xml and robots.txt).
4. Deploy. With the CLI instead: `npm i -g vercel && vercel` then `vercel --prod`.
5. After adding a custom domain, update `VITE_SITE_URL` and redeploy.

## Accessibility and performance notes

- Smooth scrolling (Lenis) applies to the mouse wheel only. Touch scrolling is native, and smoothing is off
  entirely under `prefers-reduced-motion`. Pinned and horizontal scroll sections run only on screens ≥1024 px
  with motion allowed; otherwise they become plain stacked content and a swipe carousel.
- The menu is real HTML text (searchable and screen-reader friendly). The printed menu images are
  supplementary.
- Routes are code-split. Hashed bundles live in `/static` (cached for a year); media in `/assets`
  is cached for a week.
- Structured data includes only verified facts: no ratings, reviews or unconfirmed contact details.
