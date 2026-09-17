# Vartha website brief, v2 (one page)

Last updated: 17 September 2026. Replaces the v1 brief.

## Goal

Get an owner-run business to book a 20-minute call. The pitch is **business intelligence and automation, done for you**: first you see your numbers, then we fix the leaks they show.

## What changed from v1

| v1 | v2 |
|---|---|
| Home page + `/demo` page | One page |
| Live coded dashboard with 11 industries | Two demo videos (dashboard and automation), no business named |
| Harvest paintings, wheat field, landscapes | Abstract data texture and product visuals only |
| Name note about farming, cattle and trade | "Vartha comes from vārttā, the old Sanskrit word for economics." |
| Mostly static sections | Something reacts to the cursor in every section, including empty space |
| framer-motion, Recharts, shadcn charts | `next`, `react`, `lucide-react` only |

## Brand (unchanged)

Night `#1A1917`, Cream `#F3F1EC`, Ash `#A09E97`, Brass `#E1AD66`, Parchment `#E6E2D6`, Ink `#201F1D`. Newsreader for display, Archivo for everything else (both self-hosted in `app/fonts`).

## Page, top to bottom

| # | Section | Component | Copy | Interaction |
|---|---|---|---|---|
| 0 | Nav | `Nav` | Demos · Services · How it works · FAQ · **Book a call** | Links draw an underline; the logo mark rotates; the anchors expand the hero first |
| 1 | Hero | `ScrollExpandMedia` + `DemoVideo` (dashboard) | "Know your numbers / *before* your bank does." Then: "Done-for-you business intelligence and automation for owner-run businesses…" | Video grows on scroll, title splits apart, background fades, "Skip intro" |
| 2 | Statement | `CursorFollowHero` | "SEE IT. FIX IT." · "Dashboards that show where money slips. Automations that stop it." | Letters lean toward the cursor; a card trails the cursor and flips through 6 snapshots; phones get a swipe strip |
| 3 | Demo 2 | `SplitGridSection` + `DemoVideo` (automation) | "Then it *fixes* what it finds." | Dividers draw in; media zooms on hover |
| 4 | Services | `Services` | "The dashboard finds the leak. *We fix it.*" 5 cells + "Not sure which one you need?" | Border draws, icon nudges, sparkline draws |
| 5 | How it works | `Steps` | Connect · Build · On your phone · Automate the leaks | Border draws, number turns brass |
| 6 | FAQ | `Faq` | 4 questions | `<details>`, plus sign rotates, border draws |
| 7 | Close | `Grow` + `GenerativeTree` | "Every lead, every branch, followed up" · "Grow what you can see." | Tree grows and shakes on click |
| 8 | Footer | `Footer` | Big VARTHA, one line, links | Links draw an underline |

The `GridBackdrop` glow and crosshair sit behind the whole page.

## Services shown (no prices)

1. **Answer every call.** Voice AI, after hours and weekends.
2. **Reply in seconds.** Speed to lead, plus WhatsApp and DM replies.
3. **Wake up old leads.** Lead reactivation.
4. **Collect reviews.** Google review agent.
5. **Fill the pipeline.** Meta and Google ads.

## Performance budget

- Media folder: about 3.8 MB in total. A visitor downloads only one size of each video (WebM or MP4, 1080p or 720p), plus the posters and stills.
- Videos load `preload="metadata"`, play only on screen, and show a poster with reduced motion.
- No stock photos and no external image hosts, so `next.config` stays empty.

## Still open

Domain · booking link · contact email or WhatsApp number · whether to show pricing · the "about a week" setup claim.
