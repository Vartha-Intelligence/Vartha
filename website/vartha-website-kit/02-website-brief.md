# Vartha website brief

Last updated: 17 September 2026

## What the site has to do

One job: get an owner-run business to book a 20-minute call. The dashboard demo is the proof, the call is the goal. Everything else is supporting cast.

Who lands here: owners of small service businesses in the US, Europe and the Gulf. Real estate agencies, solar installers, pool cleaning, HVAC, painting contractors, landscapers, chiropractors, med spas, gyms, trades, dental and medical clinics. Good at their trade, no clear view of their numbers, losing leads because nobody replies fast enough.

What they should think after 30 seconds: "These people will set up a live view of my business on my phone, and I won't have to do anything."

## Mood

Inspired by zen-browser.app (screenshots in `references/`). What to take from it:

- Dark, warm charcoal page. Cream text. One accent colour used sparingly.
- A big, elegant serif headline with one italic accent word in colour ("a *calmer* internet").
- Product UI floating inside rounded frames filled with classical paintings.
- A feature list on the left with one highlighted card, visual on the right that changes with it.
- A "values" row of tabs above a large framed visual.
- A light cream footer with a big wordmark and a giant cropped logo in the corner.
- Calm. Lots of space. Nothing shouts.

Use it as a mood reference only. Don't copy Zen's text, logo, illustrations or exact layout.

## Brand

| Token | Hex | Use |
|---|---|---|
| Night | `#1A1917` | Page background (taken from the logo) |
| Night 2 | `#232220` | Cards, sticky nav |
| Night 3 | `#2E2D2A` | Active or raised card |
| Line | `#3A3935` | Hairlines |
| Cream | `#F3F1EC` | Primary text on dark, logo lines |
| Ash | `#A09E97` | Secondary text |
| Brass | `#E1AD66` | Accent on dark. Italic hero word, logo square, small highlights |
| Brass deep | `#B68235` | Accent on light surfaces |
| Parchment | `#E6E2D6` | Footer band |
| Ink | `#201F1D` | Text on parchment |

Type:

- **Newsreader** (Google Fonts) for the hero and big section headings. Italic for the accent word.
- **Archivo** (Google Fonts) for everything else: nav, body, buttons, dashboard UI.

Logo: the 2x2 grid with the bottom-left cell in brass, plus the tracked-caps VARTHA wordmark. Files in `brand/`. The mark doubles as the app icon for the saved-to-home-screen dashboard (`brand/vartha-app-icon.svg`).

Buttons: primary is a cream fill with ink text and a small arrow (like Zen's "Download →"). Secondary is Night 3 fill with cream text. Rounded, about 10px radius.

Note: the older navy `#1B2A4A` palette in the project context doc is replaced on the website by the charcoal and brass from the logo you supplied.

## Sitemap

1. `/` Home (one long scrolling page)
2. `/demo` Live dashboard demo

That's it. Privacy policy can be a simple `/privacy` page later.

## Home page, section by section

### 0. Nav (sticky, blurs on scroll)

Left: grid mark + VARTHA wordmark.
Centre: How it works, Demo, After the dashboard, The name.
Right: `Book a call →` (primary button).
Mobile: mark + Book a call + menu icon (lucide `Menu`).

Because the hero locks scrolling until it expands, nav links must fire `window.dispatchEvent(new Event("scrollexpand:expand"))` before jumping to an anchor.

### 1. Hero: scroll-to-expand (component: `scroll-expansion-hero.tsx`)

- Background: a classical harvest or landscape painting, full bleed, fades out as you scroll.
- Centre: a small card showing the live dashboard (the real component, not a screenshot). It grows to near full screen as you scroll.
- Title, split in two lines that slide apart as the card grows:
  - Line 1: **Know your numbers**
  - Line 2: ***before*** **your bank does.** ("before" in brass italic)
- Small text under the card: "Live from your tools" and "Scroll to open the dashboard".
- "Skip intro" pill at the bottom.
- After it expands, this content fades in:
  - "Done-for-you revenue dashboards for owner-run businesses. Your Stripe, QuickBooks and HubSpot numbers on one live screen, saved to your phone like an app."
  - Buttons: `Book a 20-minute call →` and `Try the live demo`
  - A quiet row of text chips: Stripe · QuickBooks · HubSpot · Google Sheets

Alternate headlines if you want options in the design:

- "Your whole business, on *one* calm screen."
- "Stop finding out from your *bank balance*."
- "See the month *while* it's happening."

### 2. How it works (Zen "Productivity at its best" layout)

Heading: **Set up once. Check it with your coffee.**
Intro: "Most owners find out about a bad month from the bank balance. By then it's already over. We fix that, and you don't lift a finger."

Left: four items, one highlighted at a time (auto-advances every 5s, click to pick). Right: a painting-filled frame with a phone or desktop mock that changes with the item.

1. **We connect your tools.** Stripe, QuickBooks and HubSpot feed a private Google Sheet automatically. You don't set anything up.
2. **We build your dashboard.** From templates made for your kind of business, tuned to the numbers you actually check.
3. **It lives on your phone.** Saved to your home screen, it opens like an app, right next to WhatsApp.
4. **It taps you on the shoulder.** Alerts when something moves: a record day, an overdue invoice, a pile of missed calls.

### 3. Demo teaser

Heading: **Pick your business.**
A row of chips: Real estate, Solar, Pool cleaning, HVAC, Painting, Landscaping, Chiropractic, Med spa, Gym, Plumbing & electrical, Dental clinic.
Below: a compact version of the dashboard (hero KPI, revenue sparkline, top alert) that switches with the chip.
Link: `Open the full demo →` to `/demo?industry=<slug>`.

### 4. After the dashboard (Zen "Our Core Values" layout)

Heading: **Once you can see it, we help you fix it.**
Sub: "The dashboard shows where money is leaking. These are the things we run for you once it does."

Tabs above a large painting frame. Each tab shows a notification-style card floating on the painting:

| Tab | Card shows | Service |
|---|---|---|
| Answer every call | "Missed call, 9:42 pm → answered, job booked for Thu 10:00" | Voice AI |
| Reply in minutes | "New lead → replied in 38 seconds" | Speed to Lead, WhatsApp and DM AI, Website widget |
| Wake up old leads | "312 old quotes → 14 replied this week" | Lead Reactivation |
| Get more reviews | "Job done → review request sent → ★★★★★" | Google Review Agent |
| Fill the pipeline | "Ads → 46 new leads this month" | Meta and Google Ads |

No prices on the site for now (several are still undecided). Mention "Monthly plans, no long contracts" under the tabs.

### 5. How we work

Three short columns, no icons needed (or small lucide icons):

- **Done for you.** No software to learn. We build it, host it and keep it running.
- **Your data stays yours.** It lives in your own Google Sheet. Leave any time and keep it.
- **Small monthly, no lock-in.** One setup fee, then a small monthly to keep it fresh.

Optional later: "Dashboards from $500" once pricing is settled.

### 6. FAQ (short, 4 items, accordion)

- **Do I need to install anything?** No. It's a web link you save to your home screen. Works on iPhone, Android and desktop.
- **What if I don't use Stripe or HubSpot?** We work with what you have. If your numbers live in a spreadsheet, we can start there.
- **Who can see my numbers?** You, and anyone you share the link with. The data sits in your own Google Sheet.
- **How long does setup take?** Usually about a week from our first call.

(Check the setup time before launch.)

### 7. The name + final call to action (component: `generative-tree.tsx`)

Full-width section, the generative tree growing in the background (brass branches on Night). Keep the tree at about 60% opacity with a soft dark radial scrim behind the text, otherwise the branches cut through the words.

Small caps label: **VĀRTTĀ**
Serif note (Newsreader italic, Ash colour, max 60ch):
"In Kautilya's Arthashastra, vārttā is one of the four branches of knowledge. It covers farming, cattle and trade: the part that keeps everything else running."

Big heading: **Grow what you can see.**
Button: `Book a 20-minute call →`

### 8. Footer (Parchment band, like Zen)

- Big "VARTHA" wordmark in Ink.
- One line: "Done-for-you revenue dashboards and follow-up for owner-run businesses."
- `Book a call →` (Ink fill, Parchment text).
- Columns: **Product** (How it works, Live demo, After the dashboard) · **Company** (The name, Contact, Email) · **Legal** (Privacy).
- A giant grid mark cropped off the bottom-right corner, like Zen's rings.
- "© 2026 Vartha"

## /demo page

See `03-dashboard-demo-spec.md`.

## Imagery

Zen's look comes from classical paintings inside rounded frames. Vārttā is about farming and trade, so harvest, market and landscape paintings fit.

Public-domain paintings (download the high-res file from the museum's open-access page or Wikimedia Commons, save to `/public/art/`):

| Where | Painting |
|---|---|
| Hero background | Pieter Bruegel the Elder, *The Harvesters* (1565), The Met |
| How it works frame | Jean-François Millet, *The Gleaners* (1857), Musée d'Orsay |
| After the dashboard frame | Hans Gude or Albert Bierstadt fjord / mountain landscape (19th century) |
| Demo teaser frame | Quentin Matsys, *The Moneylender and His Wife* (1514), Louvre |

Unsplash fallbacks (checked that these URLs resolve on 17 Sep 2026; subjects are from memory, so look at them before using):

- `https://images.unsplash.com/photo-1500382017468-9049fed747ef` (field at golden hour)
- `https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05` (misty hills)
- `https://images.unsplash.com/photo-1501785888041-af3ef285b470` (lake and mountains)
- `https://images.unsplash.com/photo-1506905925346-21bda4d32df4` (peaks above clouds)

Icons: lucide-react only (ArrowRight, Menu, Phone, MessageCircle, Star, TrendingUp, Bell, Smartphone, Share, Plus).

## Responsive

- Designed mobile-first: most owners will open this from a WhatsApp or email link on their phone.
- Hero works on touch (the component handles it). Keep the title to two short lines on a 390px screen.
- Feature list stacks: item, then its visual, then the next item.
- Tabs become a horizontal scroll row.

## Accessibility and performance

- Respect `prefers-reduced-motion` (the hero already starts expanded; slow the tree to speed 0.4).
- Keyboard: the hero responds to arrow keys, Page Down and Space.
- Colour contrast: Cream and Ash on Night both pass AA for body text.
- Paintings as optimised WebP/AVIF through `next/image`, under 400 KB each.

## Still to decide before launch

1. Domain.
2. Cal.com or Calendly link for "Book a call".
3. Contact email and whether to show a WhatsApp number (useful for the Gulf).
4. Whether to show any pricing.
5. Setup time claim in the FAQ.
