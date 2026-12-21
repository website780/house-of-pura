---
name: house-of-pura-redesign
description: "Redesign of houseofpura.com: homepage first, then inner pages; style based on Ferrari DESIGN.md from awesome-design-md"
metadata:
  node_type: memory
  type: project
  originSessionId: 1e9c1b48-c176-42bf-9b19-5f8dd6948f8f
  modified: 2026-12-19T06:57:13.442Z
---

Started 2026-12-19. The user wants houseofpura.com (WordPress, B2B Indian food exporter) rebuilt as a premium site. Order agreed by the user: homepage first, inner pages only after the homepage is done.

Style chosen (by Claude, pending the user's approval as of 2026-12-19): Ferrari DESIGN.md from github.com/voltagent/awesome-design-md, adapted to the logo reds, with a serif display added after Awwwards research. Plan lives in PLAN.md, design system in DESIGN.md, audit in research/.

Homepage v1 was approved on 2026-12-19 and saved as git tag `homepage-v1` (page `/`). The same day the user asked for a separate, interactive, scroll-driven homepage-v2 based on Awwwards sites and "different than v1"; it was built at `/v2/` (src/pages/v2.astro, components in src/components/v2/). They rejected that first v2 outright (kept on branch experiment/v2-first-take) and asked for v2 to be designed again from scratch in the "Cinematic chapters" direction.

**Why:** the user supplied the design-md repo and asked for one premium style plus Awwwards research before building.

**How to apply:** follow [[no-ai-look]]; check PLAN.md section 10 for the user's answers on open points before building.
