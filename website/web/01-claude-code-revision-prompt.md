# Claude Code prompt: Vartha site v2

Open Claude Code in your existing Vartha project, copy this kit's `reference-site/` folder into the project root (or next to it), then paste everything between the lines.

---

We're revising the Vartha marketing site. The current version is wrong in six ways. A working, tested reference of the target is in `reference-site/`. Use it as the source of truth: its components, CSS and media are final. Where the current code and the reference disagree, the reference wins.

**What's wrong now and what to do**

1. **Demo must be video, not a live dashboard.** Delete the `/demo` route, the live `DashboardPreview`, every chart component, `demo-data.json`, and Recharts. Use the two videos in `reference-site/public/media/` through `components/ui/demo-video.tsx`:
   - `vartha-demo-dashboard` (business intelligence: dashboard syncs, KPIs count up, chart draws, an alert gets fixed)
   - `vartha-demo-automation` (automation: missed call answered by Voice AI, booked, confirmed on WhatsApp)
   Each has `.webm` + `.mp4`, 720p versions for phones and a `-poster.webp`. No business is named in either.
2. **One page only.** Everything lives on `/`. Nav links are anchors (`#see-it`, `#services`, `#how`, `#faq`). No other routes except an optional `/privacy`.
3. **Less code.** Target dependencies: `next`, `react`, `react-dom`, `lucide-react`, plus Tailwind and TypeScript as dev deps. Remove `framer-motion`, `recharts`, and any shadcn components the page no longer uses. Delete dead files. Copy stays in `lib/content.ts`.
4. **No farming or trade imagery or copy.** Remove the wheat field, lake, mountain and landscape images, the harvest paintings, and the Arthashastra line about farming and cattle. The hero background is `public/media/hero-bg.webp` (an abstract data texture). The only line about the name is: "Vartha comes from vārttā, the old Sanskrit word for economics."
5. **Only two demos.** Remove the 11-industry chip switcher and the teaser card.
6. **Interactive everywhere.** Every section responds to the cursor:
   - `GridBackdrop`: a page-wide hairline grid that lights up around the cursor, with crosshair lines that glide between grid lines. It works over empty space too.
   - `.line-hover`: the border draws itself around any card or row on hover, and small sparklines and icons animate inside.
   - `.link-draw`: nav and footer links draw an underline.
   - `.btn`: the arrow slides and a light sweep passes over the button.
   - `CursorFollowHero`: the big "See it. Fix it." letters lean toward the cursor while a small card trails it and flips through six dashboard snapshots. Phones get a swipeable strip instead.
   - `SplitGridSection`: hairline dividers draw in on scroll, and media zooms slightly on hover.
   - `Reveal`: blocks fade up as they enter the screen.
   - The scroll-to-expand hero and the generative tree stay.

**Target page order** (see `reference-site/app/page.tsx`)

1. Fixed nav: mark + VARTHA, anchor links, "Book a call".
2. `ScrollExpandMedia` hero with the dashboard video inside. Title: "Know your numbers / *before* your bank does." It starts dimmed so the title reads, then brightens as it expands. Underneath: one line of copy and two buttons.
3. `CursorFollowHero` with "See it. Fix it.", under the eyebrow "Business intelligence + automation".
4. `SplitGridSection`: "Then it *fixes* what it finds." Automation snapshot on the right, automation video full width below.
5. Services: a bordered grid of 5 automations plus one "Not sure which one you need?" cell.
6. How it works: 4 bordered steps.
7. FAQ: native `<details>`, no JS.
8. Generative tree + "Grow what you can see." + booking button.
9. Parchment footer with the big wordmark and the cropped grid mark.

**How to do it**

- Copy these from the reference, overwriting what's there: `components/ui/*`, `components/sections/*`, `lib/*`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/fonts/*` and `public/media/*`.
- If the current project has anything worth keeping (analytics, metadata, a privacy page), port it into the reference structure rather than the other way round.
- Keep the brand tokens exactly as in `app/globals.css`.
- Put the real booking link in `BOOKING_URL` in `lib/content.ts`. If you don't have it yet, leave the TODO.

**Checks before you finish**

- `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass.
- `grep -ri "framer-motion\|recharts\|wheat\|harvest\|cattle\|farm" .` finds nothing outside `node_modules`.
- In the browser at 1440px and 390px:
  - the hero expands with the wheel, touch, arrow keys and "Skip intro"
  - nav links jump correctly even before the hero has expanded
  - both videos play when on screen and pause when off it
  - the grid glow follows the cursor over empty space
  - the cards and rows draw their borders on hover
  - the phone view shows the swipeable card strip
- With reduced motion turned on, the hero starts expanded and the videos show their posters.
- List the files you deleted and the dependencies you removed.

Don't add new libraries, don't add a `/demo` page back, and don't use stock photos.

---

## If something looks off

- **Videos don't play in your browser.** Some Linux Chromium builds ship without H.264. The WebM files are listed first for that reason. Check that the `.webm` files were copied.
- **Hero doesn't let you scroll.** That's by design until it expands. The nav links, arrow keys and "Skip intro" all expand it.
- **The trailing card is hidden behind the next section.** Make sure nothing above `CursorFollowHero` has a CSS `transform`, because that breaks `position: fixed`.
