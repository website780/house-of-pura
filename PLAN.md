# House of Pura redesign plan

Status: draft for approval, 19 Dec 2026. Design system: [DESIGN.md](DESIGN.md). Audit of the current site: [research/site-audit.md](research/site-audit.md).

## 1. Direction in one paragraph

A cinematic, editorial export house. Warm near-black pages, full-bleed close-up photography of spices, jaggery and pulses lit from one side, one red taken from your logo and used only where a buyer should act, sharp corners, a single grotesk typeface at modest weight, and white bands where the catalogue lives. It should feel closer to a food magazine or a luxury house than to a template, and it should make a buyer in Sydney or Santiago trust you before they read a word.

## 2. Why this style (from awesome-design-md)

I read the collection and shortlisted Ferrari, Oura, McKinsey, Saint Laurent, Apple, Oracle and Bugatti. **Ferrari** is the pick:

- Its whole system is one red used scarcely on a dark editorial canvas. Your brand is already red, so it fits without inventing a new identity.
- Chiaroscuro photography (deep shadow, single light) is exactly how premium spice and food brands are shot.
- Sharp 0px corners, no shadows, no gradients and a quiet weight-500 sans are the opposite of the rounded, glowing, gradient "AI look" you dislike.
- Its "spec cell" (huge numbers with small labels) is built for your proof points: years, countries, products, certifications.
- Its white "listing" bands map directly onto your 349 packshots, which are all on white.

Changes from the Ferrari file: the red is your logo red (#CD2027) with your oxblood (#680C17) for one band per page; the canvas is a warmer near-black; the red gradient is removed. Ferrari uses one sans for everything; the food sites in section 3 almost all set big headlines in a serif, so headlines and quotes use Newsreader (a quiet editorial serif, free) and everything else uses Archivo, with its wide cut for small labels to echo the wide letters in your logo. Both can be swapped for paid fonts later. Runners-up: Oura (warm paper and serif, but its cream-and-serif look is now common on AI-built sites) and McKinsey (authoritative but corporate blue).

## 3. Awwwards and reference research

Sites checked live in Dec 2026. Award status is taken from each site's Awwwards page.

| Site | Recognition | What we borrow |
|---|---|---|
| [Agrumea Farm](https://www.agrumeafarm.it/en) (Sicilian preserves) | Awwwards Site of the Day, Nov 2026 | Proof that your colours work at award level: its palette is oxblood #762530 with a bright red-orange, almost yours. Product grid with names only, no clutter |
| [Delta Cafés](https://deltacafes.com/en) (coffee) | Site of the Day, Nov 2026 | Full-bleed video hero with a light serif headline on a dark espresso canvas. Business buyers get their own link in the main nav |
| [Kervan Gıda](https://kervangida.com/en) (Turkish confectionery exporter) | Honorable Mention, Aug 2026 | Closest business model to yours. Opens with reach ("85+ countries"), states facility size, offers a **downloadable catalogue PDF with its file size** |
| [Intercomm Foods](https://intercomm.gr) (Greek olives, since 1989) | Awwwards nominee | Buyer-first nav: Company / Products / Quality / ESG / Contact. Product families as a split block of close-up action photos |
| [Le Delizie del Tartufo](https://www.ledeliziedeltartufo.com/) (truffles) | Honorable Mention, Nov 2026 | Deep single-colour canvas, headlines revealed one line at a time over landscape photography |
| [Brightland](https://brightland.co) (olive oil) | Premium DTC reference | Oxblood still-life hero. Section headers with heading, short paragraph and text link on one line. A quiet one-line business CTA |
| [Graza](https://www.graza.co) (olive oil) | Premium DTC reference | Full-bleed photo of a hand with the product, large serif headline bottom left |
| [Diaspora Co.](https://www.diasporaco.com) (Indian spices) | Premium DTC reference | Numbers-led origin line ("150+ farms across India and Sri Lanka") and portraits of named farmers holding their crop. Its pop-ups and discount clutter are what to avoid |
| [Fortnum & Mason](https://www.fortnumandmason.com) | Heritage reference | Credentials shown quietly at the top (royal warrants, "Est. 1707"). For you: Spices Board, APEDA, FSSAI as a small line, not a badge wall |
| [Kinfolk](https://www.kinfolk.com) | Editorial reference | Generous white space, documentary photos of hands at work, small captions |
| [Aesop](https://www.aesop.com) | Restraint reference | Small type, outlined rectangular buttons, two-level text navigation, nothing decorative |
| [ofi (Olam)](https://www.ofi.com) (ingredient supplier) | B2B structure reference | Private Label as its own top-level menu item; solutions split by buyer type |

What these sites have in common:

- One deep heritage colour plus at most one bright accent on a dark or off-white canvas. Your oxblood and red are already in this family.
- A serif for big headlines, a plain sans for everything else. This is why I added a display serif to the Ferrari system (see DESIGN.md).
- Close-up texture photography, documentary hands and named people, and packshots on one consistent background.
- Proof for business buyers stated plainly: years, countries, certifications, a catalogue to download.
- A dedicated route for trade buyers and private label, with calm, repeated enquiry buttons rather than loud ones.
- Motion limited to line-by-line headline reveals, slow image reveals and a video hero. Long loading screens, floating 3D objects and scroll-jacking all hurt; two of the reference sites stalled on their own loaders.

What to avoid, from the same research: grids of icon cards, discount pop-ups and badges, rounded glowing dashboard cards, overused template fonts (Playfair, The Seasons, Cormorant), and anything that stands between a buyer and the catalogue or the enquiry form.

## 4. New site map

| Page | URL | Notes |
|---|---|---|
| Home | / | Phase 1 |
| Products | /products/ | 6 families, 21 lines |
| Product line (x21) | /products/whole-spices/ etc. | Catalogue on white, add to enquiry, spec drawer per product when you supply specs |
| Private Label | /private-label/ | New. Your strongest offer gets its own page |
| About | /about/ | Founder story, rewritten tighter |
| Quality | /quality/ | Certifications, sourcing, testing, documentation |
| Journal | /journal/ and /journal/<slug>/ | Only the 5 real articles |
| Contact | /contact/ | Importer / supplier tabs, map, details |
| Enquiry list | /enquiry/ | Review chosen products, quantities, send |

The 349 products group into six families:

| Family | Lines | Products |
|---|---|---|
| Spices & Masalas | Whole Spices, Spice Powders, Dry Whole Chilli, Masala | 85 |
| Jaggery | Jaggery (block, cube, powder, palm, coconut) | 22 |
| Pulses & Flours | Lentils & Pulses, Flour | 23 |
| Snacks | Namkeen, Banana Chips, Vacuum Chips, Makhana, Jowar Puff, Oatmeal Puff, Fryums | 93 |
| Traditional & Bakery | Khakhra, Khari/Nankhatai/Rusk, Chikki, Papad, Khichiya Papad | 37 |
| Mukhwas & Confectionery | Mukhwas, Candy | 89 |

Old WordPress URLs (/about-us/, /product-category/<slug>/, /shop-all/, /contact/, blog posts) get permanent redirects to the new ones so search rankings carry over.

## 5. Homepage, section by section

| # | Section | Canvas | Content |
|---|---|---|---|
| 1 | Navigation | transparent over hero, then dark | Logo; PRODUCTS, PRIVATE LABEL, ABOUT, QUALITY, JOURNAL; ENQUIRY (0); red REQUEST A QUOTE |
| 2 | Hero | full-bleed photo | Headline (options below), one line on what you do, REQUEST A QUOTE + EXPLORE PRODUCTS. A small credentials line (Spices Board · APEDA · FSSAI), as Fortnum shows its warrants. Caption bottom right naming the ingredient and region |
| 3 | Proof strip | dark | 7 years / 20+ countries / 349 products, 21 lines / 5 national certifications, as large numbers with hairline dividers |
| 4 | Origin statement | white | "From circuit boards to spice boards." Three sentences of the founder story, one portrait or hands-at-work photo, link to About |
| 5 | Product families | dark | Six tall photo tiles with name and count; horizontal swipe rail on mobile. A DOWNLOAD CATALOGUE (PDF, size shown) link beside the heading, as Kervan does |
| 6 | Private label | oxblood band, then dark | "Your brand. Our kitchens, packing lines and paperwork." Four numbered steps: brief and sampling; sourcing and formulation; packaging and label design; documentation and shipping |
| 7 | Who we work with | white | Four hairline rows: importers and distributors; supermarkets and retail; restaurants and food service; food manufacturers |
| 8 | Quality | soft light | Five certification marks in one tone, short text on testing and traceability, link to Quality |
| 9 | Buyers' words | dark | One large quote at a time, name, city, country, 01 / 03 counter |
| 10 | Journal | white | Three real articles: jaggery guide, whole spices, lentil packaging |
| 11 | Closing call | dark, photo | "Tell us what your market is missing." Importer / supplier switch, short form or link to Contact |
| 12 | Footer | dark | Wordmark, five link columns, address, phone, email, certifications |

Headline options for the hero (no dashes, no hype words):

1. India's pantry, packed for the world.
2. Indian spices, jaggery and pulses. Shipped to twenty countries, under our name or yours.
3. The flavours of India, ready for your shelves.

Sub line: "House of Pura sources, packs and exports Indian staples and snacks for importers, retailers and food-service buyers, under our label or yours."

## 6. Photography

This is the biggest single upgrade and the one thing code cannot fix. Current images are stock.

- **Homepage build:** I use carefully chosen, commercially licensed photographs (Unsplash / Pexels licence) matching the direction in DESIGN.md, each listed in a credits file so it can be swapped. No AI-generated images.
- **Recommended shoot (one day, about 15 frames):** 4 hero macros (whole spices, Kolhapuri jaggery being broken, chillies, dal), 6 flat-lays for family tiles, 3 hands-at-work (sorting, packing, sealing), 1 founder portrait, 1 shipment or warehouse. Dark stone, clay, brass, jute, side window light.
- **Packshots:** the existing 349 white-background images stay for now, compressed to WebP/AVIF.

## 7. Copy rules

Plain, confident, specific. Short sentences. Numbers and place names instead of adjectives. No em dashes, no "elevate, seamless, unlock, world-class, cutting-edge, journey". Fix existing typos (Fryums, Categories, Mustard, Brown, Cheese, Mukhwas).

## 8. Build approach

- **Stack:** Astro (static HTML per page, best for search ranking of 21 category pages and fast on slow connections abroad), TypeScript, plain CSS with the DESIGN.md tokens as CSS variables, a few kilobytes of vanilla JS for the menu, reveals, enquiry list and forms. No UI kit.
- **Content:** products from research/current-catalogue.json as a data file; articles as Markdown.
- **Enquiries:** enquiry list kept in the browser; forms post to a small PHP mail script on your hosting (SMTP). You put the SMTP password into the config file yourself; I will not write or see it.
- **Quality bar:** Lighthouse 95+ on mobile, WCAG AA contrast, keyboard navigable, reduced-motion respected, images lazy-loaded and sized.
- **Hosting:** static build uploaded to your existing hosting. I will ask before anything touches the live site.

## 9. Phases

| Phase | Output | Your review |
|---|---|---|
| 0. Setup | Project, tokens, fonts, logo, image pipeline (done 19 Dec 2026) | none |
| 1. Homepage | Full homepage, desktop and mobile, real content, licensed placeholder photos (first version built 19 Dec 2026) | Yes, iterate until you approve |
| 2. Inner pages | Products index, line template (x21), Private Label, About, Quality, Contact, Enquiry list, Journal, 404 | Yes, page by page |
| 3. Migration and SEO | Redirects, meta and share images, sitemap, structured data, analytics | Quick check |
| 4. Launch | Build, upload, form test, old WordPress retired | Your go-ahead |

## 10. What I need from you (defaults in brackets)

1. "5000+ products" or "349 products": which number is true for the site? [349 products across 21 lines, and I keep 5000+ out until you confirm]
2. Logo as SVG or AI file, including a white version. [I trace a clean SVG from the PNG]
3. Keep login / signup? It adds friction for B2B buyers. [Remove; enquiries need no account]
4. Certificate details to show: FSSAI licence no., APEDA RCMC, Spices Board registration. [Names only]
5. Founder name and a photo for About. [Smeet Modi, as named in testimonials; no photo]
6. Any real photos of sourcing, packing or shipments. [Licensed stock]
7. Which email should receive enquiries. [info@houseofpura.com]
8. An existing product catalogue PDF for buyers to download. [I generate one from the product data in phase 2]

## 11. Fix now on the current site (separate from the redesign)

The blog has five injected spam posts linking to a casino site, three of them on your homepage. Please delete them, check WordPress users for unknown admins, change all admin and hosting passwords, update WordPress, the theme and plugins, and run a malware scan.
