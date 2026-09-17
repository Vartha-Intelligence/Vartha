# Vartha website kit v2

A one-page site for business intelligence and automation, with two demo videos, cursor interaction in every section and fewer dependencies.

## Contents

```
README.md
01-claude-code-revision-prompt.md   paste into Claude Code in your existing project
02-demo-videos.md                   how the videos are made, and how to change them
03-one-page-brief.md                section-by-section plan, copy, interactions
04-claude-design-prompt-v2.md       optional visual exploration pass
reference-site/                     the finished one-page site (Next.js 16, Tailwind 4, TS)
  app/                              page, layout, globals.css (tokens + hover/line CSS), fonts
  components/ui/                    scroll-expansion-hero, cursor-follow-hero, split-grid-section,
                                    grid-backdrop, demo-video, reveal, generative-tree
  components/sections/              nav, services, steps, faq, closing, footer
  lib/                              content.ts (all copy), use-in-view.ts
  public/media/                     2 demo videos (webm + mp4, 1080p + 720p, posters),
                                    6 cursor-card stills, hero background
demo-video-source/                  HTML animations + render.mjs, to re-render the videos
previews/                           screenshots of the reference site
```

## Run the reference site

```bash
cd reference-site
npm i
npm run dev
```

Then open http://localhost:3000.

## Tested (17 Sep 2026)

- `tsc`, `eslint` and `next build` all pass.
- Checked in Chromium at 1440px and 390px:
  - the hero expands with the wheel, keys, touch and "Skip intro"
  - nav anchors work before the hero has expanded
  - both videos play only while on screen, and phones get the 720p files
  - the grid glow and crosshair follow the cursor over empty space
  - borders draw on hover
  - the letters and trailing card follow the cursor
  - phones get the swipe strip
  - no console errors

## Dependencies

- **Runtime:** `next`, `react`, `react-dom`, `lucide-react`. `framer-motion` and `recharts` are gone.
- **Size:** about 1,300 lines across the page, components and CSS.
