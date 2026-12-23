# MS Stocks & Textiles — Product Image Guide

This document tells you exactly which photographs to obtain and where to save
them, so the website displays real product photography instead of the neutral
"Photograph pending" placeholders.

**You never need to edit application code to add a photograph.** Save the file
with the exact filename listed below in the exact folder listed below, and the
image appears on the site.

---

## How the image system works

1. Every image lives in `public/images/` and is referenced with a relative path
   such as `/images/fabrics/ankara-vivid-print.jpg`.
2. `lib/products.ts` stores only the *filename* (`slug`) for each product — the
   path is built automatically. There is exactly one image per product and no
   image is shared between products.
3. `scripts/generate-image-manifest.mjs` scans `public/images/` and writes
   `lib/image-manifest.ts`, which lists every file that actually exists.
   It runs automatically on `npm run dev`, `npm start` and `npm run build`
   (and can be run manually with `npm run images`).
4. A component checks the manifest before rendering:
   - **file present** → the real photograph is shown (optimised by Next.js,
     serving modern AVIF/WebP to supported browsers, correct size per screen).
   - **file missing** → an on-brand ivory/gold placeholder that clearly states
     "Photograph pending" is shown instead of a broken image.
5. No stock photography is used anywhere. Nothing is downloaded from Unsplash,
   Pexels or any other external image host.

> **Important:** the demo catalogue and its prices are illustrative only. Do not
> present placeholder imagery as real MS Stocks & Textiles stock. Replace each
> entry with a genuine photograph of the actual item you sell.

---

## A. Product image checklist

There are **14 demo products**, so **14 product photographs** are needed.
Each product needs a *different* photograph — do not reuse one photo for several
products.

### Fabrics — 6 photographs

- [ ] Vivid Ankara Print — a bright, multicolour Ankara wax print
- [ ] Traditional Wax Print — a classic patterned wax print
- [ ] Gold Brocade — gold/embossed brocade showing texture
- [ ] Silk Chiffon Blend — soft, flowing chiffon, shows drape/sheen
- [ ] Vintage Ankara Series — folded stack of retro-pattern Ankara
- [ ] Certified Dutch Wax — dense, crisp Dutch wax print

### Shoes — 4 photographs

- [ ] Classic Leather Loafers — brown leather loafers, both shoes
- [ ] Suede Ankle Boots — pair of suede ankle boots
- [ ] Minimal White Sneakers — clean white leather sneakers
- [ ] Tan Leather Oxfords — tan leather oxfords, formal profile

### Bags — 4 photographs

- [ ] Full-Grain Leather Tote — structured leather tote
- [ ] Crossbody Shoulder Bag — crossbody bag with strap visible
- [ ] Satin Evening Clutch — satin clutch on its own
- [ ] Compact Camera Bag — small structured camera-style bag

---


## B. Exact filenames

Save each file with **exactly** this name (all lowercase, hyphens, `.jpg`) in the
folder shown. Any other name will not be picked up.

### Fabrics → `public/images/fabrics/`

| Product | Filename | Recommended size | Aspect ratio |
|---|---|---|---|
| Vivid Ankara Print | `ankara-vivid-print.jpg` | 1600 × 2000 px | 4:5 portrait |
| Traditional Wax Print | `traditional-wax-print.jpg` | 1600 × 2000 px | 4:5 portrait |
| Gold Brocade | `gold-brocade.jpg` | 1600 × 2000 px | 4:5 portrait |
| Silk Chiffon Blend | `silk-chiffon-blend.jpg` | 1600 × 2000 px | 4:5 portrait |
| Vintage Ankara Series | `vintage-ankara-series.jpg` | 1600 × 2000 px | 4:5 portrait |
| Certified Dutch Wax | `certified-dutch-wax.jpg` | 1600 × 2000 px | 4:5 portrait |

### Shoes → `public/images/shoes/`

| Product | Filename | Recommended size | Aspect ratio |
|---|---|---|---|
| Classic Leather Loafers | `classic-leather-loafers.jpg` | 1600 × 2000 px | 4:5 portrait |
| Suede Ankle Boots | `suede-ankle-boots.jpg` | 1600 × 2000 px | 4:5 portrait |
| Minimal White Sneakers | `minimal-white-sneakers.jpg` | 1600 × 2000 px | 4:5 portrait |
| Tan Leather Oxfords | `tan-leather-oxfords.jpg` | 1600 × 2000 px | 4:5 portrait |

### Bags → `public/images/bags/`

| Product | Filename | Recommended size | Aspect ratio |
|---|---|---|---|
| Full-Grain Leather Tote | `full-grain-leather-tote.jpg` | 1600 × 2000 px | 4:5 portrait |
| Crossbody Shoulder Bag | `crossbody-shoulder-bag.jpg` | 1600 × 2000 px | 4:5 portrait |
| Satin Evening Clutch | `satin-evening-clutch.jpg` | 1600 × 2000 px | 4:5 portrait |
| Compact Camera Bag | `compact-camera-bag.jpg` | 1600 × 2000 px | 4:5 portrait |

Product cards are displayed at a fixed **4:5 portrait** ratio. Images are
cropped from the centre (`object-fit: cover`), so keep the product centred with
a little breathing room around it.

Images saved as `.jpeg`, `.png` or `.webp` with the same base name are also
detected, but `.jpg` is the documented convention — use it unless you have a
reason not to.

---


## C. General website photographs

These are the non-product images used in the page furniture.

| Purpose | Filename | Folder | Recommended size | Aspect ratio | Required? |
|---|---|---|---|---|---|
| Homepage hero (desktop) | `hero-desktop.jpg` | `public/images/hero/` | 2000 × 2400 px | ~5:6 portrait | Required |
| Homepage hero (mobile) | `hero-mobile.jpg` | `public/images/hero/` | 1200 × 1400 px | ~6:7 portrait | Required |
| Fabrics category tile | `fabrics.jpg` | `public/images/categories/` | 1200 × 1500 px | 4:5 portrait | Required |
| Shoes category tile | `shoes.jpg` | `public/images/categories/` | 1200 × 1500 px | 4:5 portrait | Required |
| Bags category tile | `bags.jpg` | `public/images/categories/` | 1200 × 1500 px | 4:5 portrait | Required |
| About section main image | `about-primary.jpg` | `public/images/about/` | 1400 × 1750 px | 4:5 portrait | Required |
| About section accent image | `about-accent.jpg` | `public/images/about/` | 1000 × 750 px | 4:3 landscape | **Optional** |

**Total required photographs: 6 general + 14 product = 20 files.**
One additional optional file (`about-accent.jpg`) is recommended.

### Which general images can reuse product photographs

You do **not** need separate photo shoots for the category tiles — you can reuse
copies of your best product photographs:

- `categories/fabrics.jpg` — reuse your best Ankara or wax-print photo
  (e.g. a copy of `fabrics/ankara-vivid-print.jpg`).
- `categories/shoes.jpg` — reuse your best shoe photo
  (e.g. a copy of `shoes/tan-leather-oxfords.jpg`).
- `categories/bags.jpg` — reuse your best bag photo
  (e.g. a copy of `bags/full-grain-leather-tote.jpg`).

If you reuse a product photo, save it as a **separate copy** under the filename
in the table above, so each tile can be replaced independently later.

The hero, about-primary and about-accent images should be new photographs —
ideally wider lifestyle or display shots rather than a single item.

### About section accent image (optional)

`about-accent.jpg` is a small overlapping tile in the bottom-right corner of the
About section, visible on tablet and desktop only. **If the file is missing the
whole tile is hidden automatically** — no empty box and no broken layout. Add
the file whenever you have a suitable detail shot and it will appear on its own.


## D. Photography instructions

### Lighting
- Use soft, even, natural daylight. An overcast day or a window-facing setup is
  ideal; avoid direct midday sun and harsh shadows.
- Avoid mixing daylight with indoor bulbs (it creates yellow/blue colour casts).
- For fabrics, light the surface at a low angle so the weave and sheen are
  visible rather than washed out.
- Do not use the camera flash.

### Background
- Plain, uncluttered and neutral: white, cream, light grey or a soft beige that
  matches the website's ivory palette.
- No patterned cloths, printed tablecloths or visible price tags.
- Keep a consistent background across all photographs so the catalogue grid
  looks cohesive.

### Angle and composition
- **Products (fabrics, shoes, bags):** straight-on, camera level with the item,
  product centred and filling roughly 75–85% of the frame.
- **Shoes:** show the pair, both facing the same direction, slightly angled
  (three-quarter view) to reveal the profile and sole edge.
- **Bags:** front-on or a slight three-quarter angle; keep straps and handles
  tidy and untangled.
- **Fabrics:** a single folded length laid flat, or a gentle drape — avoid heavy
  creases and avoid showing your hands.
- Leave comfortable margins so centre-cropping to 4:5 never cuts off the product.

### Image quality
- Minimum 1200 px on the short edge; **1600 × 2000 px is recommended** for
  product shots.
- Use the highest quality setting on the phone or camera. Modern phone cameras
  are perfectly suitable.
- Keep the image sharp — brace the camera or use a tripod; avoid digital zoom.
- Do not apply heavy filters, vignettes or Instagram-style edits.

### File format and size
- Format: **JPEG (`.jpg` / `.jpeg`)**; PNG and WebP are also accepted.
- Keep each file under ~2 MB; around 300–800 KB is ideal.
- Filenames must be exactly as listed in section B — lowercase, hyphenated.
- Avoid spaces, brackets, `#`, `&` and accented characters in filenames.

---


## E. Replacing placeholders with real photographs

You can do this yourself; no developer is needed.

1. Open the folder for the item you are adding, for example:
   `public/images/fabrics/`
2. Copy your photograph into that folder.
3. Rename it to the exact filename from section B — for example
   `ankara-vivid-print.jpg`.
4. Repeat for each product and for the general images in section C.
5. Restart the site:
   - Development: stop the server (`Ctrl+C`) and run `npm run dev` again.
   - Production: run `npm run build` then `npm start`.
6. Refresh the browser. The placeholder is replaced by your photograph.

The image manifest is regenerated automatically whenever you start or build the
site. You can also refresh it on its own:

```bash
npm run images
```

### Rules to avoid mistakes

- **Filename must match exactly.** `Ankara-Vivid-Print.jpg` or
  `ankara vivid print.jpg` will not be detected and the placeholder will stay.
- **One photograph per product.** Never copy one photo into two product slots.
- **Do not delete the folders** inside `public/images/`.
- **Do not edit `lib/image-manifest.ts`** — it is auto-generated and is
  overwritten every time the site is started or built.
- **Keep your originals.** Store full-resolution originals somewhere safe
  outside the repository; the site only needs the resized web versions.
- **Do not commit** photographs you do not have the rights to use.

### Adding a product later

If a new product is added to `lib/products.ts`, give it a `slug` (for example
`new-product-name`), then supply
`public/images/<category>/new-product-name.jpg`. Until that file exists the card
shows the "Photograph pending" placeholder.

---

## Quick summary

| Category | Photographs needed | Folder |
|---|---|---|
| Fabrics | 6 | `public/images/fabrics/` |
| Shoes | 4 | `public/images/shoes/` |
| Bags | 4 | `public/images/bags/` |
| Hero | 2 | `public/images/hero/` |
| Category tiles | 3 | `public/images/categories/` |
| About (main) | 1 | `public/images/about/` |
| About (accent) | 1 *optional* | `public/images/about/` |
| **Total** | **20 required (+1 optional)** | |

---
