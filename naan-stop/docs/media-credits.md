# Media credits and licensing

Media comes from three sources:

1. **Artwork supplied by the restaurant** (menu files): logos, printed-menu pages and the small dish crops in
   `public/assets/images`.
2. **Openly licensed high-resolution photography** from Wikimedia Commons, fetched through the official
   Commons API and filtered to licences that allow commercial use (CC0, CC BY, CC BY-SA), plus three
   photos from Pexels under the [Pexels License](https://www.pexels.com/license/). These are in
   `public/assets/photos`.

3. **Stock video** from Pexels, used under the [Pexels License](https://www.pexels.com/license/) (free for
   commercial use, no attribution required). See [Video](#video) below.

No image was scraped from Google, Pinterest or any other website. No AI-generated media has been added.

## Video

| Scene                                    | Source                                                                                                                                              | Author      | Licence                                           |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------- |
| `scene-01-grand-opening` (homepage hero) | [A person is making bread in a kitchen](https://www.pexels.com/video/a-person-is-making-bread-in-a-kitchen-28040295/) (Pexels #28040295, 3840×2160) | Piyal Gupta | [Pexels License](https://www.pexels.com/license/) |

Like the photos, the video is **illustrative**: it shows roti cooked on a griddle and puffed over open
charcoal, not Naan Stop's own kitchen or a tandoor-baked naan. Changes: two sections (1.0–8.6 s and
10.0–12.7 s) joined with a short dissolve and made into a seamless 8.8 s loop (last second cross-faded into
the first); audio removed; cropped slightly to cut the edges of the frame; re-encoded with `npm run videos`
to H.264 MP4 + VP9 WebM at 1920×1080 and a 1080×1920 portrait MP4 (centred on the coals) for phones. The
hero plays it full-bleed. The poster frame
`public/assets/posters/scene-01-grand-opening.webp` is also the hero image for reduced-motion and
slow-connection visitors. The loop masters live in `assets-src/videos/scene-01-grand-opening.mp4` and
`scene-01-grand-opening-portrait.mp4` (not committed). Pexels doesn't require credit, but it is listed on `/photo-credits` as a courtesy. Replace it with
footage of the restaurant's own tandoor when available.

## Source files (kept locally in `assets-src/`, not committed)

| Source                                                                | Files                                              | Used for                                                 |
| --------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------- |
| `Naan_Stop_Consistent_Menu_7_Pages` (finalized menu, 12 Dec 2026)     | `00_Front_Cover.png` … `06_Page_6.png` (1103×1426) | Printed-menu viewer, menu PDF, emblem logo, 6 dish crops |
| `Naan_Stop_Original_Photo_Menu.zip` (earlier menu draft, 10 Dec 2026) | `Page_1.png` … `Page_6.png` (2550×3300)            | Mascot logo, 20 dish photographs                         |

All crops are produced by `scripts/prepare-assets.mjs` (`npm run assets`); exact crop boxes are in that file.

## High-resolution photography (`public/assets/photos`)

These photos are **illustrative**: they show the kind of dish or scene, not Naan Stop's food or premises. The
site says so in the footer and on `/photo-credits`.

Each photo is cropped, resized to 640–2560 px WebP and, for `naan-herb`, colour-corrected
(`scripts/prepare-photos.mjs`). CC BY and CC BY-SA require attribution, which the site publishes at
**`/photo-credits`** (linked from every page footer). Keep that page live for as long as the photos are used.
Under CC BY-SA, our modified versions (crops) are shared under the same licence.

| Key                | Source file (Wikimedia Commons)                                                                                                                                                                                      | Author             | Licence      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------------ |
| `tandoor-flame`    | [Тандыр в процессе нагрева.JPG](https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B0%D0%BD%D0%B4%D1%8B%D1%80_%D0%B2_%D0%BF%D1%80%D0%BE%D1%86%D0%B5%D1%81%D1%81%D0%B5_%D0%BD%D0%B0%D0%B3%D1%80%D0%B5%D0%B2%D0%B0.JPG) | Sergvideo          | CC BY-SA 3.0 |
| `tandoor-coals`    | [Naan Flatbread inside Tandoor 01.jpg](https://commons.wikimedia.org/wiki/File:Naan_Flatbread_inside_Tandoor_01.jpg)                                                                                                 | Ravi Dwivedi       | CC BY-SA 4.0 |
| `naan-pull`        | [Naan Flatbread inside Tandoor 03.jpg](https://commons.wikimedia.org/wiki/File:Naan_Flatbread_inside_Tandoor_03.jpg)                                                                                                 | Ravi Dwivedi       | CC BY-SA 4.0 |
| `naan-onion`       | [Nan, Noon, Paan, Faan- kolkata.jpg](https://commons.wikimedia.org/wiki/File:Nan%2C_Noon%2C_Paan%2C_Faan-_kolkata.jpg)                                                                                               | Tapas Kumar Halder | CC BY-SA 4.0 |
| `naan-herb`        | [Restaurant Rajasthan (Paris) - Garlic Naan (2).jpg](<https://commons.wikimedia.org/wiki/File:Restaurant_Rajasthan_(Paris)_-_Garlic_Naan_(2).jpg>)                                                                   | Benoît Prieur      | CC0          |
| `spice-dabba`      | [Spices in an Indian kitchen.JPG](https://commons.wikimedia.org/wiki/File:Spices_in_an_Indian_kitchen.JPG)                                                                                                           | Dharmadhyaksha     | CC BY-SA 3.0 |
| `spice-tins`       | [Indian Spices (49696133942).jpg](<https://commons.wikimedia.org/wiki/File:Indian_Spices_(49696133942).jpg>)                                                                                                         | Ajay Suresh        | CC BY 2.0    |
| `spice-market`     | [Indian spices for sale at the Anjuna flea-market, Anjuna Beach, Goa.jpg](https://commons.wikimedia.org/wiki/File:Indian_spices_for_sale_at_the_Anjuna_flea-market%2C_Anjuna_Beach%2C_Goa.jpg)                       | sara marlowe       | CC BY 2.0    |
| `samosa`           | [Indian Samosa by clumsy home chef.jpg](https://commons.wikimedia.org/wiki/File:Indian_Samosa_by_clumsy_home_chef.jpg)                                                                                               | ClumsyHomeChef     | CC BY-SA 4.0 |
| `tandoori-chicken` | [Tandoori chicken Indian.jpg](https://commons.wikimedia.org/wiki/File:Tandoori_chicken_Indian.jpg)                                                                                                                   | pelican            | CC BY-SA 2.0 |
| `tandoori-leg`     | [Tandoori chicken laccha piyaz1 (36886283595).jpg](<https://commons.wikimedia.org/wiki/File:Tandoori_chicken_laccha_piyaz1_(36886283595).jpg>)                                                                       | Bharat Mirchandani | CC BY-SA 2.0 |
| `curry-cream`      | [Chicken tikka masala.jpg](https://commons.wikimedia.org/wiki/File:Chicken_tikka_masala.jpg)                                                                                                                         | Michael Hays       | CC BY 2.0    |
| `kadai-paneer`     | [Kadai Paneer (15913018051).jpg](<https://commons.wikimedia.org/wiki/File:Kadai_Paneer_(15913018051).jpg>)                                                                                                           | Yummy O Yummy      | CC BY 2.0    |
| `paneer-handi`     | [Kadai Paneer - Mohali 2016-08-06 8215.JPG](https://commons.wikimedia.org/wiki/File:Kadai_Paneer_-_Mohali_2016-08-06_8215.JPG)                                                                                       | Biswarup Ganguly   | CC BY 3.0    |
| `dal-bucket`       | [Dal makhani.jpg](https://commons.wikimedia.org/wiki/File:Dal_makhani.jpg)                                                                                                                                           | TarnishedPath      | CC BY-SA 4.0 |
| `paneer-naan`      | [Butter Roti and Paneer Butter Masala at Praha.jpg](https://commons.wikimedia.org/wiki/File:Butter_Roti_and_Paneer_Butter_Masala_at_Praha.jpg)                                                                       | Harshil Mehta      | CC BY-SA 4.0 |
| `gulab-jamun`      | [Gulab jamun (Gibraltar, November 2020).jpg](<https://commons.wikimedia.org/wiki/File:Gulab_jamun_(Gibraltar%2C_November_2020).jpg>)                                                                                 | Cabeza2000         | CC BY-SA 4.0 |
| `festive-sweets`   | [Diwali greetings shot with Gulab Jamun and Milk Cake.jpg](https://commons.wikimedia.org/wiki/File:Diwali_greetings_shot_with_Gulab_Jamun_and_Milk_Cake.jpg)                                                         | Sayantan Sarkar    | CC BY-SA 4.0 |
| `biryani`          | [Biryani by Fatima.JPG](https://commons.wikimedia.org/wiki/File:Biryani_by_Fatima.JPG)                                                                                                                               | Fatimahope         | CC BY-SA 4.0 |
| `biryani-egg`      | [Shrimp Biriyani.JPG](https://commons.wikimedia.org/wiki/File:Shrimp_Biriyani.JPG)                                                                                                                                   | Jyothis            | CC BY-SA 3.0 |
| `masala-dosa`      | [Masala dosa 01.jpg](https://commons.wikimedia.org/wiki/File:Masala_dosa_01.jpg)                                                                                                                                     | Marajozkee         | CC BY-SA 4.0 |
| `chicken-65`       | [Chicken 65 (Dish).jpg](<https://commons.wikimedia.org/wiki/File:Chicken_65_(Dish).jpg>)                                                                                                                             | Amiyashrivastava   | CC BY-SA 3.0 |
| `dal-tadka`        | [Dal Tadka-Delhi.jpg](https://commons.wikimedia.org/wiki/File:Dal_Tadka-Delhi.jpg)                                                                                                                                   | AugustineKajur     | CC BY-SA 4.0 |
| `chicken-curry`    | [Chicken Gravy "Jhol".jpg](https://commons.wikimedia.org/wiki/File:Chicken_Gravy_%22Jhol%22.jpg)                                                                                                                     | Shukanto Das       | CC BY-SA 4.0 |

Five photos come from Pexels, chosen for their clean backgrounds and light: the three steps of **Every Naan Has a
Story** (home page chapter 03), `naan-platter` (home page chapter 02, the contact page header and the naan
& roti row of the menu list) and `tandoor-glow` (Our Story, "The tandoor"). The Pexels License allows commercial use without attribution; they are credited on
`/photo-credits` anyway. Originals are 2964–6067 px wide.

| Key                 | Source (Pexels)                                                                                                                                       | Author             | Licence        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | -------------- |
| `naan-platter`      | [Delicious Indian Garlic Naan with Curry](https://www.pexels.com/photo/delicious-indian-garlic-naan-with-curry-38579059/) (#38579059)                 | Prateek Lall       | Pexels License |
| `tandoor-puff`      | [Traditional Tandoor Oven with Baking Bread](https://www.pexels.com/photo/traditional-tandoor-oven-with-baking-bread-33556462/) (#33556462), mirrored | Pexels User        | Pexels License |
| `bread-basket`      | [Assorted Indian Breads in a Wicker Basket](https://www.pexels.com/photo/assorted-indian-breads-in-a-wicker-basket-28674556/) (#28674556)             | Kunal Lakhotia     | Pexels License |
| `garlic-naan-plate` | [A Plate of a Cheese Garlic Naan](https://www.pexels.com/photo/a-plate-of-a-cheese-garlic-naan-10337726/) (#10337726)                                 | Alberta Studios    | Pexels License |
| `tandoor-glow`      | [Traditional Tandoori Bread Baking in Clay Oven](https://www.pexels.com/photo/traditional-tandoori-bread-baking-in-clay-oven-37223237/) (#37223237)   | Tahir Xəlfəquliyev | Pexels License |

Original files are kept in `assets-src/photos/` (not committed). The registry with alt text and credits is
`src/data/photos.js`.

## Logos

| File                                                         | Origin                                                    | Notes                                                                                                                                                                               |
| ------------------------------------------------------------ | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/assets/logos/naan-stop-logo*.{png,webp}`             | Mascot lock-up cropped from the original photo menu cover | Artwork not modified. The crop includes a sliver of the menu frame, hidden by the arch badge in the UI. **Replace with the master logo file (transparent PNG/SVG) when available.** |
| `public/assets/logos/naan-stop-emblem.webp`                  | Round emblem from the finalized front cover               | Low resolution (500 px); replace with the master file.                                                                                                                              |
| `public/assets/logos/naan-stop-emblem-round.webp`            | Same emblem cut out on transparency, centred (footer)     | Cut from the 1103 px cover by `scripts/emblem-cutout.mjs`; regenerate from the master file when available.                                                                          |
| `public/favicon.png`, `apple-touch-icon.png`, `icon-512.png` | Square crop of the mascot                                 |                                                                                                                                                                                     |
| `public/assets/og-image.jpg`                                 | Top of the original photo menu cover                      | Social sharing image                                                                                                                                                                |

## Dish photographs (`public/assets/images`)

⚠️ **License to confirm with the owner.** These photos appear in the restaurant's own menu files, but the
files don't say whether they're the restaurant's own photography, licensed stock or AI-generated
images. Before launch, the owner should confirm the right to publish each one online, or replace it.

| Image key                                                                                                  | Source page                 | Notes                                                                                                       |
| ---------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------- |
| paneer-curry, chicken-dum-biryani\*, tandoor-naan, masala-dosa-thali                                       | Original photo menu, cover  | \*`chicken-dum-biryani` from page 3                                                                         |
| tomato-soup, veg-samosa, chicken-tenders                                                                   | Original photo menu, page 1 |                                                                                                             |
| paneer-tikka, chili-chicken, tandoori-chicken, chicken-tikka                                               | Original photo menu, page 2 |                                                                                                             |
| masala-dosa, idly-vada                                                                                     | Original photo menu, page 3 |                                                                                                             |
| chicken-curry, kadai-paneer, saag-paneer                                                                   | Original photo menu, page 4 |                                                                                                             |
| hakka-noodles, ice-cream, mango-lassi                                                                      | Original photo menu, page 5 |                                                                                                             |
| chicken-65, paneer-butter-masala, curry-sampler, garlic-naan, biryani-copper, spices, gulab-jamun-rasmalai | Finalized menu pages 2–6    | Low resolution (270–485 px wide). Look illustrated or AI-generated. Replace with real photos when possible. |

The site labels all food photos as _"illustrative; presentation may vary"_ (footer, menu, dish dialog and
gallery). Dishes without their own photo show their category photo, captioned as such.

### Signature dishes

All eight signature cards now use the high-resolution photos (`signaturePhoto` in `src/data/menu.js`). These
show a typical version of each dish, not Naan Stop's plate. Replace them with the restaurant's own photos when
possible.

## AI-generated video

None yet. The homepage hero uses stock footage (see [Video](#video) above); the other scenes in
`docs/cinematic-shotlist.md` still show photos. If AI clips are added, list every clip here as
**AI-generated promotional footage (Higgsfield, <model>, <date>)**, and never as photographs of actual
dishes or premises.

## Fonts and icons

- Cormorant Garamond and DM Sans: Google Fonts, SIL Open Font License 1.1.
- Lucide icons: ISC License.
