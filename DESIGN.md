---
version: 1.1
name: House of Pura, Cinematic Pantry
basis: Ferrari DESIGN.md from VoltAgent/awesome-design-md (copy kept in research/reference-ferrari-DESIGN.md)
description: A cinematic, editorial export house. Dark warm canvas, full-bleed chiaroscuro food photography, one red used sparingly, sharp corners, a quiet serif for headlines and a grotesk for everything else. Light white bands are used only where the catalogue lives, so the existing white-background packshots sit in them cleanly.

colors:
  primary: "#CD2027"          # Pura Red, the logo's lit bottom face
  primary-active: "#9B1E21"   # logo left facet; press state
  oxblood: "#680C17"          # logo right (shadow) facet; the one full-colour band per page
  canvas: "#171310"           # warm near-black, never pure black
  canvas-elevated: "#27211C"
  hairline: "#352D26"
  ink: "#FFFFFF"
  body: "#A39B92"             # running text on dark (6.8:1)
  muted: "#6F665E"            # captions on dark, large text only
  canvas-light: "#FFFFFF"     # catalogue bands, matches packshot backgrounds
  surface-soft-light: "#F6F4F0"
  surface-strong-light: "#ECE8E1"
  ink-on-light: "#171310"
  body-on-light: "#5C544C"    # 7.5:1 on white
  hairline-on-light: "#D9D3CA"
  on-primary: "#FFFFFF"       # 5.8:1 on Pura Red
  focus: "#CD2027"
  # Spice palette (v1.1): flat colour for content moments, never for buttons, never as gradients
  turmeric: "#D9A441"         # product shelf band, journal cover; dark ink on it (8.6:1)
  cardamom: "#4B5631"         # journal cover; white text on it (7.8:1)
  clay: "#8E5130"             # journal cover; white text on it (6.2:1)

typography:
  display-family: "'Newsreader', 'Times New Roman', serif"   # variable: opsz 6-72, wght 200-800; use opsz 72 for display
  family: "'Archivo', 'Helvetica Neue', Arial, sans-serif"    # variable: wght 100-900, wdth 62-125
  upgrade: "Display: Tiempos Headline (Klim) or GT Super Display. Sans: Söhne + Söhne Breit (Klim) or Neue Haas Grotesk"
  display-mega:   { family: display, size: 92px, weight: 400, lineHeight: 1.0, tracking: -0.025em }
  display-xl:     { family: display, size: 64px, weight: 400, lineHeight: 1.04, tracking: -0.02em }
  display-lg:     { family: display, size: 44px, weight: 400, lineHeight: 1.1, tracking: -0.015em }
  display-md:     { family: display, size: 30px, weight: 400, lineHeight: 1.25, tracking: -0.01em }
  quote:          { family: display, size: 38px, weight: 300, lineHeight: 1.25, tracking: -0.015em }
  title-md:       { size: 18px, weight: 600, width: 100, lineHeight: 1.25 }
  body-lg:        { size: 18px, weight: 400, width: 100, lineHeight: 1.6 }
  body-md:        { size: 16px, weight: 400, width: 100, lineHeight: 1.6 }
  body-sm:        { size: 14px, weight: 400, width: 100, lineHeight: 1.55 }
  label:          { size: 12px, weight: 600, width: 125, lineHeight: 1.4, tracking: 0.14em, transform: uppercase }
  button:         { size: 13px, weight: 600, width: 125, lineHeight: 1, tracking: 0.14em, transform: uppercase }
  nav-link:       { size: 12px, weight: 600, width: 125, lineHeight: 1.4, tracking: 0.12em, transform: uppercase }
  number-display: { size: 88px, weight: 400, width: 100, lineHeight: 1, tracking: -0.03em, features: "tnum" }

rounded: { none: 0px, input: 2px, full: 9999px }   # 0px everywhere; full only for the enquiry count badge

spacing: { xxxs: 4px, xxs: 8px, xs: 16px, sm: 24px, md: 32px, lg: 48px, xl: 64px, xxl: 96px, super: 144px }

layout:
  container: 1320px
  gutter: 24px (desktop) / 20px (mobile)
  grid: 12 columns
  section-padding: 96px desktop, 64px mobile; hero has none (photo is full-bleed)
---

## Overview

House of Pura should read like a cinematic food magazine that happens to take export orders. The page floor is a warm near-black. Photography does the work: macro, raking side-light, deep shadow, real texture (cracked jaggery, split cardamom, chilli skins, dal in hand-thrown bowls). Type stays quiet and exact. Red appears only where the visitor should act, and once per page as a full oxblood band.

Two typefaces with strict roles. Newsreader, a quiet editorial serif, is used only for display headlines and quotes, at regular weight and sentence case. Archivo does everything else: body, navigation, buttons, labels and the large proof numbers. Its wide cut (width 125) on small uppercase labels echoes the wide lettering in the House of Pura logo, so the type feels like it belongs to the mark rather than to a template. The Ferrari source uses a single sans; the serif was added because nearly every award-level food site in the research sets headlines in a serif.

## Principles

1. **Red is for action.** Pura Red fills primary CTAs and the enquiry count, nothing else. Oxblood fills at most one band per page.
1a. **Spice colour for content (added in v1.1 after client review: v1.0 read as too plain).** Turmeric, cardamom and clay are flat fills for content moments: the product shelf band, journal covers, and similar. Each is used as a solid block with the real product floating on it. One spice band per page; never on buttons, never blended into each other.
2. **Photograph as chrome.** Heroes are full-bleed photographs with the headline set over the lower third. No boxes, frames, overlays of shapes or illustrations on top of images. A plain bottom-up scrim of canvas colour at 0 to 60% opacity is allowed for legibility.
3. **Sharp corners.** 0px radius on buttons, cards, images, bands and the nav. Inputs get 2px. The only round thing is the enquiry count badge.
4. **Modest weight.** Serif display at 400, never bold, never all caps. Body at 400. No italic "emphasis word" tricks inside headlines.
5. **Hairlines, not shadows.** 1px rules separate rows and columns. No drop shadows, no glass, no blur panels.
6. **Dark for story, white for catalogue.** Story sections (hero, origin, private label, testimonials, CTA, footer) sit on the dark canvas. Catalogue, certifications and forms sit on white or soft-light bands.

## Never use (the "AI look" ban list)

- Gradients of any kind on surfaces, text or buttons. The Ferrari file lists a red gradient: dropped.
- Purple, violet, indigo, orange-to-pink, teal glows, aurora blobs, mesh backgrounds, noise-glow hero art.
- Dot grids, graph-paper grids, decorative dot clusters, sparkles, "beam" lines, bento tiles with icons.
- Glassmorphism, frosted cards, glowing borders, soft 24px rounded cards with drop shadows.
- Pill-shaped CTAs, emoji, generic line-icon sets in coloured circles.
- Em dashes in copy, and words like elevate, unlock, seamless, curated journey, world-class, cutting-edge, game-changer, delve.
- Infinite marquees of logos, typewriter headlines, cursor followers, magnetic buttons, scroll-jacking.
- AI-generated photography or illustration.
- Overused template fonts: Inter, Poppins, Playfair Display, Cormorant, Instrument Serif, Fraunces, The Seasons, Clash Display, Satoshi.
- Loading screens, discount pop-ups, sticky offer badges, grids of icon cards.

## Components

**Top nav.** 72px tall. Transparent over the hero with white text; becomes canvas-coloured with a hairline bottom border after 80px of scroll. Logo left (the triangle mark plus wordmark, white version on dark). Centre or right: PRODUCTS, PRIVATE LABEL, ABOUT, QUALITY, JOURNAL in nav-link style. Far right: "ENQUIRY (n)" text link and a primary button "REQUEST A QUOTE". Mobile: logo, enquiry count, MENU text button opening a full-screen canvas sheet with large display-md links.

**Buttons.** Primary: Pura Red fill, white button text, 48px tall, 0 radius, padding 0 32px. Hover: background steps to primary-active over 200ms. Outline: 1px white (on dark) or 1px ink (on light), transparent fill; hover fills with the border colour and inverts text. Text link: button style with a 1px underline that grows from left on hover.

**Hero (cinema).** 100svh on desktop, 88svh on mobile, full-bleed image or 8 to 12 second muted loop. Headline in display-mega at the lower left inside the container, max 12 to 14 words over two or three lines. Body-lg sub line in body colour, then primary + outline CTA. A small label at the lower right names the photograph (for example "Kolhapuri jaggery, Maharashtra").

**Spec strip.** 4 columns divided by vertical hairlines. Each cell: number-display value, label below. Example: 7 years exporting / 20+ countries / 349 products across 21 lines / 5 national certifications.

**Category tile (feature-card-photo).** Image fills the tile at 4:5, 0 radius. Below: title-md name, body-sm count ("36 blends"), and a label link "VIEW RANGE". Hover: image scales 1.00 to 1.04 over 700ms, nothing else moves.

**Product card (catalogue, on white).** White packshot at 1:1, name in title-md, category in label style, and a text button "ADD TO ENQUIRY" that turns into "ADDED" with a tick-free state change (text plus a hairline underline). 4-up desktop, 2-up mobile.

**Oxblood band.** Full-width, oxblood background, white display-lg headline, body in rgba(255,255,255,0.75), one outline-on-dark button. Used once per page.

**Process rows.** Numbered 01 to 04 in label style, display-md title, body-md text, separated by hairlines. Horizontal 4-up on desktop, stacked on mobile.

**Audience rows.** Full-width rows with a top hairline: audience name in display-md on the left, one line of body in the middle, "ENQUIRE" text link on the right. Hover on a row reveals a small photo that follows the row (fixed position, not the cursor).

**Testimonial.** One quote at a time in quote style, name in label style, city and country in body colour. Previous / next as text buttons "PREV" "NEXT" with a 01 / 03 counter.

**Forms.** Underline-only fields on white (1px hairline-on-light, focus 1px ink), 2px radius where boxed. Labels in label style above fields. Segmented switch for "I am an importer / I am a supplier" as two text tabs with an underline indicator.

**Footer.** Dark canvas. Large wordmark line at top, then 5 columns: Products, Company, Private label, Contact, Certifications. Bottom bar: legal line, current year, small links. No social icon circles: plain text links.

## Eye-catching moments (v1.1)

The client asked for more to catch a buyer's eye. These are the sanctioned devices; they get attention from real product, real photography and the brand's own mark, not from effects.

- **Hero slideshow.** Four full-bleed photographs (whole spices, dried chillies, jaggery, lentils) crossfade every 6.5s with a slow 1.12 to 1.0 zoom. Numbered text buttons 01 to 04 with a 1px progress line, and a caption naming the ingredient. Pauses when the tab is hidden; no autoplay with reduced motion.
- **Counting numbers.** The proof strip counts up once when it enters the viewport.
- **Product shelf.** Real cut-out packshots (white bowls) on a turmeric band, in a staggered row that slides sideways as the page scrolls (desktop) or swipes (mobile). It never moves on its own, so it is not a marquee. Each bowl lifts and tilts on hover.
- **Range tiles.** Bright, colourful product photography, no numbers; on hover the photo zooms gently (the rising-packshot hover and the 01-06 numbers were removed at the client's request).
- **Brand triangle.** The logo's three-facet triangle, drawn very large and cropped, sits in the oxblood band in tones of the band colour.
- **Scroll-lit statement.** One large serif sentence whose words brighten from 25% to 100% as it scrolls through the viewport.
- **Row previews.** Audience rows sit beside a sticky photo frame that changes to the hovered row's photo; on mobile each row carries a thumbnail.
- **Journal covers.** Stock photographs at 4:3 (the client preferred photos to colour covers with packshots).
- **Lifestyle photography.** People, kitchens, markets and shipping, alongside ingredient shots (client request). Our story pairs a meal photo with an inset of harvest.

## Motion

- Section content: fade from 0 to 1 and translate 16px to 0, 700ms, cubic-bezier(0.2, 0.7, 0.2, 1), staggered 60ms per line. Runs once.
- Images: always visible (never hidden while they wait to be revealed); they settle from scale 1.06 to 1.0 over 1600ms as they come into view. The earlier bottom-up clip reveal made photos look late to load.
- Hero headline: lines rise in once on load. No looping animation anywhere.
- Native scroll. No smooth-scroll hijacking, no pinned horizontal scroll sections on mobile.
- prefers-reduced-motion: everything appears instantly.

### Scroll and hover (v1.2)

All driven from one requestAnimationFrame per scroll; none of it runs on its own, and all of it is off with reduced motion.

- **Heading lines.** Section headings are split into their rendered lines; each line rises out of its own mask, 110ms apart. Re-split on resize. The heading keeps its full text as its accessible name.
- **Photo depth.** Photos with `data-depth` drift a few percent inside their frames as they cross the screen (range tiles and journal 4%, story 5 to 6%, enquiry 5%, wide band 9%). The image is scaled just enough to cover the travel.
- **Hero exit.** As the hero scrolls away, the photo lags behind (moves at about a quarter of the scroll speed) and the words lift and fade.
- **Staggered range.** On desktop the middle column of range tiles drifts against the outer two; the story inset floats against the main photo.
- **Drawn rules.** The rule under each range name and journal date draws in from the left as the card arrives.
- **Private label steps.** A white line runs across the four steps as the band scrolls, and each step brightens as the line reaches it (on mobile, as the step reaches the middle of the screen).
- **Navigation.** Slides away while reading down, returns on any scroll up; a thin progress line along its bottom edge.
- **Hover focus.** Hovering a range tile or journal card dims its neighbours; the photo zooms gently.

## Photography direction

- Dark stone, aged brass, unglazed clay, raw jute, worn wood. Raking window light from one side. Deep blacks that merge into the canvas colour.
- Macro detail for heroes; overhead flat-lays for category tiles; hands at work (sorting chillies, breaking jaggery, packing) for the private-label and about pages.
- Real people and places from House of Pura's supply chain wherever possible. Captions name the ingredient and region.
- Packshots stay on pure white, 1:1, consistent lighting, so they sit in white catalogue bands.

## Responsive

| Width | Changes |
|---|---|
| < 640px | display-mega 44px, display-xl 36px, display-lg 28px, number-display 56px; tiles 1-up in a horizontal snap rail; product cards 2-up; nav collapses to MENU sheet |
| 640 to 1024px | display-mega 64px; tiles 2-up; spec strip 2 x 2 |
| 1024 to 1440px | full scale; tiles 3-up; product cards 4-up |
| > 1440px | container caps at 1320px; photography stays full-bleed |

Touch targets at least 44px. Focus ring: 2px Pura Red outline with 2px offset, never removed.
