---
name: motion-preferences
description: "What the user rejected in motion/scroll design for House of Pura (subtle effects set, first v2) and what they chose instead (cinematic chapters)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 1e9c1b48-c176-42bf-9b19-5f8dd6948f8f
  modified: 2026-12-19T11:07:50.067Z
---

**Round 1 (19 Dec 2026).** The user asked for subtle scroll/hover effects on the homepage; eight were added (heading line reveals, photo drift, hero exit, staggered tiles, drawn hairlines, progress line, nav hide, hover dimming). They replied "revert back". Kept on branch `experiment/scroll-effects`.

**Round 2 (19 Dec 2026).** The user asked for a separate interactive, scroll-driven homepage-v2 "different than v1". The first v2 was built at /v2/ with these features:
- Giant condensed-caps wordmark whose letters flew away on scroll.
- Page colour shifting through turmeric, oxblood and paper.
- A drawn journey path and an odometer.
- A horizontal pinned rail and an expanding photo.

The verdict was "did not like v2 at all". The reasons they ticked were:
- Big narrow capitals.
- Colour changes.
- Too much movement.
- Not premium enough.

It is kept on branch `experiment/v2-first-take`. They then chose the "Cinematic chapters" direction:
- Dark throughout.
- Full-screen photo chapters that slide over each other.
- One short serif line per screen.
- Very little text.

**Round 3 (19 Dec 2026).** The cinematic v2 was built as seven full-screen photo chapters, each with one serif line. The verdict: "its just 6 slides". It was too thin to work as a homepage. They then asked Claude to find reference websites related to their own business, show them, and build from the one they pick.

**Round 4 (19 Dec 2026).** Claude showed eight real reference sites. The user liked only Empire Teas (empireteas.com), a Sri Lankan tea exporter selling to trade buyers. They rejected the luxury shops (Gourmet House Caviar, Épices Rœllinger, Daphnis and Chloe), ofi, and the Indian consumer brands (Subko, Diaspora Co., Bombay Sweet Shop). Empire Teas has:
- A video at the top with a serif capitals headline.
- Inquire Now always visible.
- Brands / Private Label / Bulk as photo cards.
- Big export numbers.
- A certification logo wall and a strengths grid.
- Trade-fair news.
- A warm cream and dark-brown palette.

They then asked for more references like it (sheet: research/references-2.html).

**Why:** they want premium and calm. Busy, novelty motion and loud type read as cheap to them.

Round 5 (2026-12-19): chose "Empire Teas with A": Empire Teas' homepage structure (offer cards, stats, strengths, certifications) with Dilmah's warmth. Built at /v2/. I first gave it Dilmah's own cream, brown and gold colours with rounded cards and pill buttons; the user objected ("why does the color scheme change the color scheme is defined"), so v2 went back to the DESIGN.md tokens and rules. They also allowed new stock photos and stock video.

**How to apply:**
- Keep the serif (Newsreader) for display.
- References supply layout and structure only. Colours, corners and buttons always come from DESIGN.md / global.css tokens (canvas, white and soft bands, Pura Red for action, one oxblood band, 0 radius, no pills), on every page and version.
- Limit motion to a few slow, purposeful moves.
- A homepage still needs real substance: range, process, proof and enquiry. A mood piece alone is not enough.
- When the direction is unclear, show real reference websites from their industry, numbered, rather than invented sketches. That worked here, as with photos ([[photo-preferences]]).
- See also [[no-ai-look]].
