# House of Pura website: handover for Claude

Read this first. It holds everything a new session needs: what the project is, where it stands, the client's taste (learned over many rounds of feedback), and what to do next. Also read DESIGN.md (design system, binding) and PLAN.md (site map and phases). Detailed notes on the client's feedback, round by round, are in docs/claude-memory/.

## The project

- Client: House of Pura LLP, a B2B Indian food exporter in Mumbai (spices, jaggery, pulses, snacks, bakery, mukhwas; 349 products in 21 lines, 6 families). Buyers are importers, supermarkets, food service and manufacturers abroad.
- Current live site: houseofpura.com, an old WordPress site. Not touched by us. It has spam blog posts (a compromised account); the client must clean that up themselves.
- Goal: a premium redesign. Homepage first, then inner pages.
- Repo: https://github.com/website780/house-of-pura (public). Branch `main`.
- Hosting: Vercel project `house-of-pura` (team website-3900s-projects), linked to the GitHub repo. Every push to `main` deploys to https://house-of-pura.vercel.app/ automatically. houseofpura.com does NOT point there yet.

## Where things stand (23 Dec 2026)

- The two homepages swapped addresses on 23 Dec 2026. The main homepage at `/` is the one built as "v2"; the first homepage, built as "v1", is kept at `/v2/` (noindex). Older notes, the audit and docs/claude-memory/ use the old names. Internal file names did not change: components/v2, v2.css and v2.ts belong to `/`; components/home belongs to `/v2/`, except Shelf, Interlude, Quality, Testimonials and Closing, which both pages use.
- First homepage, now at `/v2/`: Git tag `homepage-v1` is the snapshot approved earlier. Since then: tighter section spacing, first hero slide zooms on load, shelf heading is "A taste of our range.", families heading is "Six families. One supplier." (the 349 stat stays in the stats row; the client does not want "349" in headings).
- Main homepage at `/`: built on the "Empire Teas with A" layout (Empire Teas structure, Dilmah warmth) using DESIGN.md colours. Hero is a 15 s montage video (public/video/hero-montage-1080.mp4 and -720.mp4), five 3 s clips cut and joined, not edited. The turmeric "A taste of our range." bowls section was added after the range panels.
- Main homepage, 23 Dec 2026: the user froze everything down to and including the bowls section. Do not change it unless they ask. Below it the order is now: global reach (oxblood, with a 3D globe in three.js: src/scripts/globe.ts, countries in src/data/routes.ts; the user asked for it to turn without stopping and for the countries to pulse, so this is the one allowed exception to "no looping animation"; the logo triangle is the fallback. BEFORE LAUNCH: only Australia and Chile are confirmed, the other 19 countries are stand-ins marked `confirmed: false` until the client sends the real export list), our story, photo statement ("We know what you are looking for"), quality list, how an order works (photo plus 4 steps), one buyer quote at a time, journal, enquiry form. Interlude, Quality, Testimonials and Closing come from components/home and are shared with `/v2/`, so an edit there changes both pages (the compact enquiry form is set in v2.css, for `/` only). The "Our strengths" icon grid and the dark photo banner at the end were removed. Heading sizes on this page were tuned by the user in two rounds (68px was "very big", 46px a little small): section headings max 54px, hero max 82px, stat numbers max 60px (108px was "too big"), set in v2.css under `.v2-home`. Keep them there.
- Banner feedback, 21 Dec 2026: no text and no dark layer on banner pictures or video, sharp images, a very classy hero. Options sheet: research/banner-options.html, waiting for a pick; not built yet.
- Open question to the client: which motion reference (1 to 8 in research/motion-references.html) to build as a moving section on the main homepage. They rejected a rotating ring of bowls. A sheet of all 53 examples is on their Desktop ("Motion references - all examples.html") and a copy is research/motion-references-all.html.
- Inner pages are not built. Nearly every nav and card link (products, product lines, private label, about, quality, journal, enquiry, contact) is a 404.
- The enquiry form posts to /api/enquiry.php, which does not exist (falls back to mailto info@houseofpura.com).
- Full audit of both homepages with prioritised fixes: research/audit-2026-12-21.md.

## Stack and commands

- Astro 7 static site, TypeScript strict, sharp for images. Fonts via @fontsource-variable (Archivo, Newsreader).
- `npm run dev` (port 4321), `npm run build`, `npx astro preview --port 4322`, `npx astro check` (keep at 0 errors, 0 warnings).
- .claude/launch.json has: house-of-pura (dev 4321), house-of-pura-built (preview 4322), research-sheets (python http.server on 4330 serving research/).
- Key files: src/pages/index.astro (main homepage), src/pages/v2.astro (first homepage), src/components/home/*, src/components/v2/*, src/scripts/main.ts (shared behaviour: nav, reveals, hero slideshow, counters, shelf scroll, carousels, enquiry form), src/scripts/v2.ts, src/styles/global.css (tokens), src/styles/v2.css, src/data/site.ts + catalogue.json + packshots.json, src/layouts/Base.astro.
- main.ts declares a global `const reduceMotion`; other scripts end with `export {};`. Respect prefers-reduced-motion everywhere.
- Ignored by git: backups/ (zip of v1), research/video-source/ (raw stock clips), .env*, .vercel, public/api/config.php.
- Experiment branches kept for reference: `experiment/scroll-effects` (rejected subtle effects), `experiment/v2-first-take` (rejected first v2).

## Rules from the client (follow strictly)

Look and copy
- No "AI look": no gradients (especially orange/purple), dot or grid backgrounds, glows, glassmorphism, pill buttons, icon-card grids, shadows, blur. No em dashes in copy or in anything written for the client.
- But not plain either: they called the first restrained version "very plain". Get attention from real photography, colour bands from spice tones and a few purposeful motions.
- Colours, corners and buttons ALWAYS come from DESIGN.md / global.css: canvas #171310, Pura Red #cd2027 for action only, oxblood #680c17 for one band, 0 radius everywhere. References give layout only, never colours. (They objected strongly when v2 got Dilmah's cream/gold palette.)
- Serif (Newsreader) for display, Archivo for the rest. Avoid template fonts (Inter, Poppins, Playfair, Instrument Serif, Cormorant).
- No 01 to 06 numbers on range tiles.

Photos
- Bright, colourful, styled stock food photography (free Unsplash, never Unsplash+; Pexels if needed). Vegetarian only.
- Rejected: their own packshots as banners, dark moody shots, rural or market portraits, ship/container shots, chilli close-ups, flat studio close-ups, generic Indian food that does not match the product line. Check research/current-catalogue.json to match a photo to what the line really sells.
- Liked: hands cooking or serving with no faces, spice flat-lays and cones, makhana in a wooden bowl on slate, colourful sugar-coated sweets.
- Hovers subtle (gentle zoom only). Photos must never wait hidden behind a reveal.
- Log every photo source in research/photo-credits.md.

Motion
- Calm and premium. Rejected: big narrow capitals, page colour changes, too much movement, a mood piece with no substance ("its just 6 slides"), the turning ring of bowls.
- A few slow, purposeful moves. A homepage needs real content: range, process, proof, enquiry.

Working with the client
- When direction is unclear, show real reference websites from their industry, numbered, and let them pick. Numbered photo option sheets also work well. Guessing again does not.
- They write short messages, often with screenshots. Make the exact change asked; do not change neighbouring things ("only change this").
- Explain in plain words; they are not a developer.

Safety
- Never write SMTP passwords or any secret into the repo (public/api/config.php is gitignored and must stay so).
- Ask before anything that touches houseofpura.com or its hosting (Hostinger). Pushing to main deploys to the Vercel preview domain, which is fine.
- The repo is public: no client secrets, no private contact data beyond what is already on their public site.

## Next steps (suggested order)

1. Quick wins from the audit: og:image and share tags, Organization/LocalBusiness structured data, robots.txt and sitemap, 404 page, contrast fixes (footer copyright, inactive form tab, shelf labels), pause button on the `/v2/` hero slideshow, testimonial fade, font preload, lighter and lazier main homepage video. Also noindex the vercel.app domain or set the canonical to houseofpura.com before launch.
2. Get the client to pick a banner layout, photos and clips from research/banner-options.html, then build it on both homepages. Also a motion reference if they still want a moving section.
3. Build inner pages from PLAN.md section 4 (products, 21 product line pages, private label, about, quality, journal, contact/enquiry) and the enquiry form backend.
4. From the client: real photos (factory, team, founder, real packs), product specs (pack sizes, MOQ, shelf life, HS codes), catalogue PDF, export country list, certificate numbers.
