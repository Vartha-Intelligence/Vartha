# Claude Design prompt: Vartha website

## Before you paste

1. Optional but worth it: set up a Vartha design system in Claude Design first. Upload everything in `brand/` (logo PNGs, SVG marks, `tokens.css`) and publish it.
2. Start a new design project and attach:
   - `references/zen-01-hero.png` to `zen-05-footer.png` (mood reference)
   - `brand/vartha-logo-dark.png`, `brand/vartha-mark.png`, `brand/vartha-app-icon.svg`
   - `02-website-brief.md` and `03-dashboard-demo-spec.md`
   - `demo/demo-data.json`
   - `components/ui/scroll-expansion-hero.tsx` and `components/ui/generative-tree.tsx`
   If a file type won't upload, skip it. The prompt below carries the essentials on its own.
3. Paste everything between the lines.

---

Design a two-page marketing website for **Vartha**, a small agency that sets up done-for-you revenue dashboards for owner-run service businesses (real estate agencies, solar installers, pool cleaning, HVAC, painting contractors, landscapers, chiropractors, med spas, gyms, plumbing and electrical, dental clinics) in the US, Europe and the Gulf. The client's Stripe, QuickBooks and HubSpot data flows into a Google Sheet, and a live dashboard reads it on every load. The client saves that dashboard to their phone's home screen, where it opens like an app. Once they trust us, we run their follow-up: AI call answering, fast lead replies, lead reactivation, review requests, WhatsApp and DM replies, ads.

The site has one goal: get the owner to book a 20-minute call. The dashboard demo is the proof.

**Pages:** `/` (one long scrolling home page) and `/demo` (a full interactive dashboard demo). Minimal, calm, a little bit striking. Not corporate.

**Mood:** use the attached zen-browser.app screenshots as the reference for feel, not as a template. Take from them: a warm charcoal page, cream text, one accent colour used sparingly, a large elegant serif headline with a single italic accent word in colour, product UI floating inside rounded frames filled with classical paintings, a feature list with one highlighted card beside a changing visual, a row of value tabs above a big framed image, and a light cream footer with a huge wordmark and a giant logo cropped off the corner. Don't copy Zen's words, logo or exact layout.

**Brand (use exactly):**
- Night `#1A1917` page, Night 2 `#232220` cards, Night 3 `#2E2D2A` active card, Line `#3A3935`
- Cream `#F3F1EC` text, Ash `#A09E97` secondary text
- Brass `#E1AD66` accent on dark, Brass deep `#B68235` accent on light
- Parchment `#E6E2D6` footer band with Ink `#201F1D` text
- Newsreader for the hero and big headings (italic for the accent word), Archivo for everything else
- Logo: the attached 2x2 grid mark with the bottom-left cell in brass, and the tracked-caps VARTHA wordmark
- Primary button: cream fill, ink text, small arrow. Secondary: Night 3 fill, cream text.
- Icons: lucide only

**Home page, in order:**

1. **Sticky nav.** Mark + wordmark left. How it works, Demo, After the dashboard, The name in the centre. "Book a call →" on the right.

2. **Scroll-to-expand hero.** Build this with the behaviour of the attached `scroll-expansion-hero.tsx`: a full-bleed classical harvest painting behind (Bruegel's *The Harvesters* feel), and a small rounded card in the centre showing the live dashboard. As the visitor scrolls, the card grows to nearly full screen, the painting fades, and the two title lines slide apart to the left and right. Title line 1: "Know your numbers". Line 2: "*before* your bank does." with "before" in brass italic. Small text under the card: "Live from your tools" and "Scroll to open the dashboard". A "Skip intro" pill at the bottom. Once expanded, fade in: "Done-for-you revenue dashboards for owner-run businesses. Your Stripe, QuickBooks and HubSpot numbers on one live screen, saved to your phone like an app." Buttons: "Book a 20-minute call →" and "Try the live demo". A quiet row: Stripe · QuickBooks · HubSpot · Google Sheets. Please show the hero in three states on the canvas: start, halfway, expanded.

3. **How it works.** Heading "Set up once. Check it with your coffee." Left column: four items, one highlighted like Zen's active card: "We connect your tools", "We build your dashboard", "It lives on your phone", "It taps you on the shoulder" (one-sentence descriptions from the brief). Right: a painting-filled rounded frame (Millet's *The Gleaners* feel) with a phone mock whose screen changes per item: data flowing into a sheet, the dashboard, a home screen with the Vartha icon next to WhatsApp, a notification.

4. **Demo teaser.** Heading "Pick your business." A row of 11 industry chips. Below them a compact dashboard (hero KPI, 30-day sparkline, top alert) that changes with the chip. Link "Open the full demo →".

5. **After the dashboard.** Heading "Once you can see it, we help you fix it." Five tabs above a large painting frame (a calm fjord or mountain landscape): Answer every call, Reply in minutes, Wake up old leads, Get more reviews, Fill the pipeline. Each tab shows a floating notification-style card on the painting, for example "Missed call, 9:42 pm → answered, job booked for Thu 10:00". No prices. Under the tabs: "Monthly plans, no long contracts."

6. **How we work.** Three short columns: "Done for you", "Your data stays yours", "Small monthly, no lock-in".

7. **FAQ.** Four-item accordion (questions in the brief).

8. **The name + final CTA.** Full-width dark section with the attached `generative-tree.tsx` effect behind it: a brass tree slowly growing on Night with drifting motes, kept subtle (about 60% opacity, soft dark scrim behind the text so branches never cut through words). Small caps label "VĀRTTĀ". A short Newsreader italic note: "In Kautilya's Arthashastra, vārttā is one of the four branches of knowledge. It covers farming, cattle and trade: the part that keeps everything else running." Big heading "Grow what you can see." Button "Book a 20-minute call →".

9. **Footer.** Parchment band. Huge VARTHA wordmark in Ink, one line of description, a dark "Book a call →" button, three link columns (Product, Company, Legal), and a giant grid mark cropped off the bottom-right corner.

**/demo page:** follow `03-dashboard-demo-spec.md` and use the numbers in `demo-data.json`. The essentials:
- Controls row: industry select (all 11), time range 7D / 30D / 90D / 12M, Desktop / Phone toggle, "Sample data" badge.
- Header: sample business name and city, a pulsing brass dot with "Synced from Google Sheet · just now", and chips for the connected sources.
- A big hero KPI (revenue month to date with a year-over-year change) plus three smaller KPI tiles specific to the industry.
- Revenue chart: this year vs last year for 12M, daily area for shorter ranges. One axis, thin lines, quiet grid, hover tooltip.
- Leads by source (horizontal brass bars), a conversion funnel, a live activity feed with Stripe / QuickBooks / HubSpot chips.
- Alerts with icon + label, and under each a gentle line like "What we'd do: Voice AI →" that links back to the services section.
- An "Add to Home Screen" card with iPhone and Android steps and the Vartha app icon shown beside a WhatsApp-style icon grid.
- Phone view: the same dashboard inside a 390px phone frame on a painting background, with a bottom tab bar, and a payment notification toast that slides in after a few seconds.
- Bottom CTA: "Want this with your numbers?" + "Book a 20-minute call →".
- Chart series colours in this fixed order: `#BA8530`, `#2E9E86`, `#6A8FE8`, `#D25F45`. Status colours only for alerts: good `#4CAF7A`, warn `#E3B341`, bad `#E5534B`.
If the data file isn't attached, invent realistic numbers for a fictional HVAC company in Columbus, OH and label it "(sample)".

**Responsive:** design mobile-first (most owners open links on their phone). Show the home page at 1440px and 390px, and the demo in both Desktop and Phone views.

**Motion:** slow and soft. The hero expansion, the feature list auto-advancing every 5 seconds, the growing tree, the notification toast. Respect reduced motion.

**Tech for handoff:** Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui, framer-motion, Recharts (via shadcn chart), lucide-react. Reuse the two attached components as they are, from `components/ui/`. Build one shared `DashboardPreview` component used by the hero card, the demo teaser and the demo page.

Keep copy short and plain. No buzzwords, no em dashes, no fake testimonials, no fake client logos, no invented stats presented as real.

---

## Follow-up prompts (use one at a time)

- "Tighten the hero: the title should fit on two lines at 390px, and the card at the start should be a phone-shaped 300x400 preview."
- "Give me two more takes on the How it works section: one with a desktop mock instead of a phone, one with no mock and just big numbers."
- "Make the footer mark bigger and crop it harder, like the Zen rings."
- "The demo feels busy. Cut to hero KPI, revenue chart, alerts and activity, and move the rest behind a 'More' tab."
- "Package this as a handoff to Claude Code."

## After Claude Design

Send it to Claude Code with the handoff bundle, then give Claude Code `04-build-and-integration.md` and the `components/` folder from this kit.
