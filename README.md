<p align="center">
  <img src="Brand%20Pack/assets/logo-horizontal.svg" alt="Vartha" width="240">
</p>

# Vartha

Marketing site for Vartha, a done-for-you business intelligence and automation service for owner-run businesses.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Netlify](https://img.shields.io/badge/deploy-Netlify-00C7B7?logo=netlify&logoColor=white)
![License](https://img.shields.io/badge/license-none_yet-lightgrey)

## Overview

Vartha sells two things to small business owners: a live dashboard that pulls numbers from tools like Stripe, QuickBooks and HubSpot, and automations that fix what the dashboard shows (missed calls, slow replies, stale leads, reviews). This repo holds the one-page site that explains the offer, two demo videos, and the brand and planning material behind it. The site is a Next.js app in [`website/web`](website/web).

![Screenshot: hero](website/web/previews/01-hero-start.png)

| Dashboard opening on scroll | See it. Fix it. |
| --- | --- |
| ![Hero mid-scroll](website/web/previews/02-hero-mid.png) | ![Cursor-follow cards](website/web/previews/04-see-it-hover.png) |
| **Automation demo** | **Services** |
| ![Fix it section](website/web/previews/05-fix-it.png) | ![Services](website/web/previews/07-services-hover.png) |
| **Footer** | **Mobile** |
| ![Footer](website/web/previews/17-footer.png) | ![Mobile](website/web/previews/16-mobile-see-it.png) |

## Demo videos

Click a poster to open the video.

| Business dashboard | After-hours automation |
| --- | --- |
| [![Dashboard demo](website/web/public/media/vartha-demo-dashboard-poster.webp)](website/web/public/media/vartha-demo-dashboard.mp4) | [![Automation demo](website/web/public/media/vartha-demo-automation-poster.webp)](website/web/public/media/vartha-demo-automation.mp4) |

The six cards used in the cursor-follow section:

<p>
  <img src="website/web/public/media/card-1-revenue.webp" width="150" alt="Revenue card">
  <img src="website/web/public/media/card-2-leads.webp" width="150" alt="Leads card">
  <img src="website/web/public/media/card-3-alert.webp" width="150" alt="Missed call alert card">
  <img src="website/web/public/media/card-4-automation.webp" width="150" alt="Automation card">
  <img src="website/web/public/media/card-5-reply.webp" width="150" alt="Reply card">
  <img src="website/web/public/media/card-6-home-screen.webp" width="150" alt="Home screen card">
</p>

## Features

- One-page site with sections for demos, services, how it works, FAQ and a closing "grow" section.
- Scroll-expand hero that opens the dashboard demo video as you scroll, with a skip link.
- Cursor-follow card section, bordered split-grid section and cursor-reactive grid backdrop.
- Two demo videos (business dashboard, after-hours automation) in WebM and MP4, 1080p and 720p, with posters.
- Generative tree graphic rendered from a self-contained script in a sandboxed iframe.
- Smooth scrolling with [Lenis](https://github.com/darkroomengineering/lenis).
- `/privacy` page rendered from [`lib/legal.ts`](website/web/lib/legal.ts), with a build-time warning while placeholders remain.
- Security headers set in [`next.config.ts`](website/web/next.config.ts): CSP, HSTS (production), `X-Frame-Options`, `Permissions-Policy` and others.
- All site copy in one file, [`lib/content.ts`](website/web/lib/content.ts).
- Demo videos are re-renderable from HTML with Playwright and ffmpeg.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Lenis, lucide-react, clsx, tailwind-merge |
| Backend / database | None. The site is static content with no API routes or env vars. |
| Tooling | ESLint 9 (`eslint-config-next`), Playwright (demo rendering), ffmpeg (demo rendering) |
| Hosting | Netlify with `@netlify/plugin-nextjs` |

## Project structure

```text
.
├── netlify.toml                  Netlify build settings
├── Brand Pack/                   Logos, favicons, brand HTML sheets
├── Contexts/                     Project and deployment notes
├── Prompts/                      Prompts for the sample dashboards
├── Excel Files/                  Sample data
├── Media/                        Logo selections
└── website/web/                  The Next.js app
    ├── app/                      layout, page, globals.css, fonts, /privacy route
    ├── components/
    │   ├── sections/             nav, services, steps, faq, footer, grow section
    │   ├── ui/                   scroll-expansion-hero, cursor-follow-hero, split-grid-section,
    │   │                         demo-video, generative-tree, grid-backdrop, smooth-scroll, ...
    │   └── brand/                Vartha mark
    ├── lib/                      content.ts (copy), legal.ts (privacy text), hooks, utils
    ├── public/media/             Demo videos, posters, card images
    ├── brand/                    Design tokens and logo files
    ├── demo-video-source/        HTML animations and render.mjs to re-render the videos
    ├── LEGAL-TODO.md             Open legal decisions for /privacy
    └── 0*-*.md                   Website briefs and prompts used to build the site
```

## Getting started

### Prerequisites

- Node.js 20.9 or newer (required by Next.js 16)
- npm
- ffmpeg and Chromium, only if you re-render the demo videos

### Install

```bash
git clone https://github.com/raudhra/Vartha.git
cd Vartha/website/web
npm install
```

### Environment variables

None. The code reads only `NODE_ENV`, which Next.js sets itself.

### Run, build, lint

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

There is no test suite.

## Usage

Edit copy, links and media paths in [`website/web/lib/content.ts`](website/web/lib/content.ts). It exports `BOOKING_URL`, `NAV`, `MEDIA`, `SERVICES`, `STEPS` and `FAQ`; the components only render them.

To fill in the privacy page, replace the `[[ PLACEHOLDER ]]` values in [`lib/legal.ts`](website/web/lib/legal.ts). The build and dev server print a warning until none are left. [`LEGAL-TODO.md`](website/web/LEGAL-TODO.md) lists what each one needs.

To re-render the demo videos:

```bash
cd website/web/demo-video-source
npm install
npx playwright install chromium
npm run render            # both videos, stills and hero background into ./out
node render.mjs demo1     # only the dashboard video
```

## How it works

`app/page.tsx` composes the page from section components, and every string and media path comes from `lib/content.ts`. The demo videos are built from HTML files in `demo-video-source/`, where each animation is a pure function of time. `render.mjs` steps through time frame by frame, screenshots each frame with Playwright, and encodes with ffmpeg into `public/media/`.

```mermaid
flowchart LR
  A["demo-video-source HTML"] -->|"render.mjs: Playwright + ffmpeg"| B["public/media"]
  C["lib/content.ts"] --> D["app/page.tsx"]
  B --> D
  E["components/sections and ui"] --> D
  F["lib/legal.ts"] --> G["app/privacy/page.tsx"]
  D --> H["next build"]
  G --> H
  H -->|"@netlify/plugin-nextjs"| I["Netlify"]
```

## Deployment

[`netlify.toml`](netlify.toml) sets the base directory to `website/web`, the build command to `npm run build`, publish directory to `.next`, and uses `@netlify/plugin-nextjs`. Connect the repo to a Netlify site and it builds on push. More notes are in [`Contexts/netlify-deployment.md`](Contexts/netlify-deployment.md). No live URL is recorded in the repo.

## Known limitations

- The privacy page still has placeholders (legal entity, address, privacy email, EU/UK representatives, hosting region, email provider). See [`LEGAL-TODO.md`](website/web/LEGAL-TODO.md).
- The site sets no non-essential cookies, so `cookie-settings.tsx` renders nothing yet.

## Contributing

Fork the repo, create a branch, make your change, run `npm run lint` and `npm run build` in `website/web`, and open a pull request against `main`.

## License

No license file is present, so all rights are reserved by default.

## Author

Rudra Pratap, [@raudhra](https://github.com/raudhra)
