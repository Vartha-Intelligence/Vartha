# Vartha website — context (draft 1)

Status snapshot of the marketing site as of 2026-09-17. For the original spec see `01-claude-design-prompt.md`, `02-website-brief.md`, `03-dashboard-demo-spec.md`, `04-build-and-integration.md`.

## What Vartha is

A small agency selling done-for-you revenue dashboards to owner-run service businesses (HVAC, real estate, solar, pool cleaning, painting, landscaping, chiropractors, med spas, gyms, plumbing/electrical, dental — US, Europe, Gulf). Stripe/QuickBooks/HubSpot feed a Google Sheet; a live dashboard reads it and saves to the owner's phone home screen like an app. Once trusted, Vartha also runs follow-up: AI call answering, fast lead replies, lead reactivation, review requests, WhatsApp/DM replies, ads. Site's only goal: book a 20-minute call. The dashboard demo is the proof.

## Build status

Two pages, Next.js App Router + TypeScript + Tailwind v4 + shadcn/ui + framer-motion + Recharts + lucide-react, exactly as specced.

- `app/page.tsx` — full one-page scroller: nav → scroll-expand hero → how-it-works → demo teaser → after-the-dashboard → how-we-work → FAQ → name/tree + final CTA → footer.
- `app/demo/page.tsx` — full interactive `/demo` dashboard (desktop + phone views).
- `components/ui/scroll-expansion-hero.tsx`, `components/ui/generative-tree.tsx` (+ `generative-tree-utils/generative-tree-source.ts`) — the two 21st.dev kit components, patched per `04-build-and-integration.md`.
- `components/dashboard/` — shared `DashboardPreview` (used by hero card, demo teaser, and `/demo` itself), charts.
- `components/sections/` — one file per home-page section.
- `components/demo/demo-view.tsx` — `/demo` page logic (industry/range/view controls, phone frame, payment toast).
- `brand/` — logo files, `tokens.css` (Night/Cream/Brass palette).
- `data/demo-data.ts` + `demo-data.json` — sample data for all 11 industries (HVAC = Northwind Heating & Air, Columbus OH, per spec's fallback instruction).
- `public/art/` — the three self-hosted paintings (hero-harvest, gleaners-hills, fjord-mountains).

`tsc --noEmit` and `next build` both pass clean. No TODO/placeholder markers left in the codebase.

## Verification done this session

Ran the actual app rather than just reading code:

- Installed Playwright + Chromium (dev dependency, browser cached at `~/.cache/ms-playwright`) since no `chromium-cli` was available in this environment.
- Smoke-tested `/` and `/demo` via `curl` (server-rendered HTML, no error strings) and then in a real headless browser at 1440px and 390px — zero console/page errors on either route.
- Screenshotted every home-page section (hero start/expanded, how-it-works, demo teaser, after-the-dashboard, tree/CTA, footer) and both `/demo` views (desktop full dashboard, phone-framed with bottom tab bar).
- Confirmed the how-it-works phone mock auto-advances through its 4 screens every 5s and respects `prefers-reduced-motion` (reads correctly from `components/sections/how-it-works.tsx`).
- Confirmed the `/demo` payment toast fires ~6s after load, per `components/demo/demo-view.tsx`.

## Bug found and fixed

**Mobile hero text overflow.** At 390px the hero headline (`text-5xl`, no smaller breakpoint) wrapped to 4 lines and visually collided with the dashboard card underneath — this is exactly the problem named in the brief's own first follow-up prompt ("the title should fit on two lines at 390px"). The 300×400 phone-shaped starting card was already correct; only the type scale was wrong.

Fix: `components/ui/scroll-expansion-hero.tsx` — headline classes changed from `text-5xl ... md:text-7xl lg:text-8xl` to `text-[1.75rem] sm:text-5xl md:text-7xl lg:text-8xl`, plus `px-4` and reduced `gap`. Verified with a fresh screenshot: now sits cleanly on two lines with no overlap. No other viewport regressions (only the base/mobile breakpoint changed).

## Outstanding — not yet applied

The brief lists five follow-up prompts "use one at a time." None have been done except that the mobile-hero fix above satisfies the first one's core complaint:

1. ~~Tighten the hero for 390px~~ — text-size part done above; card was already 300×400.
2. Two alternate takes on How it works (desktop-mock version, no-mock/big-numbers version) — not done.
3. Bigger, harder-cropped footer mark (like Zen's rings) — not done.
4. Simplify `/demo` to hero KPI + revenue chart + alerts + activity, move the rest behind a "More" tab — not done.
5. Package as a Claude Code handoff — not done.

## Knowledge graph

Ran `/graphify` on this directory (57 files: 34 code, 5 docs, 18 images). Output lives in `graphify-out/` (`graph.html`, `GRAPH_REPORT.md`, `graph.json`). One flagged item: `brand/tokens.css` was skipped as a false-positive "sensitive" file (likely due to hex color values) — not included in the graph.

Health check surfaced 54 dangling-endpoint edges / 1 self-loop / 6 collapsed edges, expected because the docs-extraction subagent referenced components/sections by loose names that don't always match AST-derived symbol IDs exactly. Graph is usable but not fully cross-linked on those specific edges.

Top god nodes: `cn()` (37 edges), `Claude Design Prompt: Vartha Website` doc (21), `compilerOptions` (16), `DashboardPreview()` (10), `GenerativeTree()` (9). `DashboardPreview()` is the single component referenced across all three spec docs and both live pages — the highest-betweenness bridge node in the graph, since it's the shared component used by the hero card, the demo teaser, and `/demo` itself (as the build guide specifically calls for).
