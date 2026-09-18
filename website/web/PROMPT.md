# Claude Code prompt: v3 (heading font + slower scroll with stop points)

Unzip this pack into your project root as `vartha-v3-update/`, open Claude Code there and paste everything between the lines.

---

Update the Vartha site with two changes. Tested replacement files are in `vartha-v3-update/`. If our files still match the v2 reference, copy those files over ours. If they've drifted, apply the same changes by hand, using the pack as the spec. When you're done, delete `vartha-v3-update/`.

## 1. Replace the display font

The Newsreader serif headings with an italic brass accent word look generic. Replace them everywhere.

- Add **Bricolage Grotesque** (variable font) as the display face, and remove Newsreader from the project completely.
  - Font file: `vartha-v3-update/app/fonts/bricolage-grotesque-latin.woff2`. Copy it to `app/fonts/`, and delete `app/fonts/newsreader-*`.
  - In `app/layout.tsx`, load it with `next/font/local` as `--font-bricolage`, weight `"200 800"`, and delete the Newsreader `localFont` block.
- In `app/globals.css`:
  - Point the display font at it: `--font-display: var(--font-bricolage), var(--font-archivo), ui-sans-serif, sans-serif;`
  - Give `.font-display` weight 500, `letter-spacing: -0.035em` and `font-variation-settings: "opsz" 96`.
  - Add the `.accent` class: brass text plus a 0.06em underline that draws in when its block gets `data-inview="true"`. `.accent-on` shows the underline straight away.
- Replace every `<em className="...text-brass">…</em>` with `<span className="accent">…</span>`. That's "fixes" in the split grid and "We fix it." in Services. In the hero, "before" uses `accent accent-on`. No italics anywhere.
- The small line under "Grow what you can see." becomes plain Archivo in `text-ash` (not italic, not display).
- Body and UI text stay Archivo.

## 2. Slower scrolling with stop points

Right now the page flies past. Make it glide, and make it pause on the important parts.

1. **Smooth, slower scroll.** Run `npm i lenis`. It's the only new dependency, about 4 KB gzipped. Add `components/ui/smooth-scroll.tsx` from the pack and render `<SmoothScroll />` once, next to `<GridBackdrop />` in `app/page.tsx`. It does the following:
   - It creates Lenis with `lerp: 0.07` and `wheelMultiplier: 0.65`, so each wheel notch moves about 35% less and eases to a stop.
   - It waits (`lenis.stop()`) until the hero fires `scrollexpand:expanded`, then starts. When the hero fires `scrollexpand:collapsed`, it stops again.
   - It adds **stop points**: `lenis/snap` in `proximity` mode snaps to the top of every `main section[id]`. When you stop scrolling within a quarter of a screen of a section's top, the page settles onto it.
   - It listens for a `vartha:goto` event (detail: `"#id"`) and scrolls there smoothly.
   - With reduced motion turned on, it does nothing.
   - Remove `html { scroll-behavior: smooth; }` from `globals.css`, because it fights Lenis. Keep `section[id] { scroll-margin-top: 4rem; }`.
2. **Hold points.** Add `components/ui/hold.tsx`. `<Hold extra="50vh">` pins its child on screen for an extra half screen of scrolling, using CSS `position: sticky` only. Wrap `<CursorFollowHero>` ("See it. Fix it.") in it.
3. **Hold the automation video.** In `split-grid-section.tsx`, add a `holdWide` prop that pins the wide media row (`sticky top-16`, extra 70vh, video capped at `max-h-[calc(100svh-7.5rem)]`). Pass `holdWide` on the `#fix-it` section.
4. **Slower hero.** In `scroll-expansion-hero.tsx`:
   - Add `const SPEED = { wheel: 0.0005, touch: 0.003, touchBack: 0.006, key: 0.12 }` and use it in place of the old hard-coded numbers.
   - Fire `scrollexpand:expanded` the first time progress reaches 1, and `scrollexpand:collapsed` on collapse.
   - **Fix this bug:** `collapse()` must set progress to `0.98`, not the current value. Otherwise it re-opens itself straight away and scrolling back up into the hero never works.
5. **Nav.** In `nav.tsx`, `go()` dispatches `scrollexpand:expand`, then on the next frame dispatches `vartha:goto`. If Lenis isn't running (`<html>` lacks the `lenis` class), it falls back to `scrollIntoView()`.
6. **Snapping inside held sections.** Sections inside `<Hold>` must snap via the Hold wrapper: `el.closest("[data-hold]") ?? el`. If you register a section whose parent is sticky, Lenis snap sets `position: static` on that parent and the hold stops pinning.

Tuning knobs, if it still feels too fast or too slow:
- `wheelMultiplier` (0.5 to 0.8)
- `lerp` (0.05 to 0.1)
- `Hold extra` (30vh to 100vh)
- snap `distanceThreshold` ("15%" to "35%")
- `SPEED.wheel` in the hero

## 3. Media

Copy `vartha-v3-update/public/media/*` over `public/media/`. The demo videos and stills are re-rendered with Bricolage headings; everything else in them is the same.

Also copy `vartha-v3-update/demo-video-source/base.css` and `package.json` into our `demo-video-source/` (if we have that folder), so future renders use the same font.

## Checks

- `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass.
- `grep -ri "newsreader\|<em" app components` finds nothing.
- In the browser at 1440px:
  - the hero needs about 20 wheel notches to open
  - after that, 3 notches move roughly 200px
  - "See it. Fix it." stays pinned for a moment
  - the automation video pins under the nav while it plays
  - stopping just above a section settles onto it
  - nav links land each section just under the nav
  - scrolling up at the very top closes the hero again
- At 390px, touch scrolling still works natively and the holds still pin.
- With reduced motion, there's no Lenis, no snapping, and the hero starts open.

---
