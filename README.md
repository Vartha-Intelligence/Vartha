# Vartha

The marketing site for Vartha, a done-for-you business intelligence and automation service for owner-run businesses. Live at [vartha.tech](https://vartha.tech).

It is a single page with two demo videos, plus a privacy page and a 404 page. It is built with Next.js 16 (App Router, Turbopack), React 19, TypeScript and Tailwind CSS 4, and hosted on Netlify. Every route is static.

## Layout

```
.github/workflows/     ci.yml (tests), netlify-deploy.yml (previews + production)
netlify.toml           Netlify build settings
website/
  ui/                  pages, sections, widgets, brand marks, JSON-LD tag, CSS
  core/                hooks, scroll logic, SEO builders (metadata, robots, sitemap, JSON-LD)
  content/             copy, legal text, SEO data, images and videos, fonts
  platform/            Next/TS/lint/test configs, security headers, tests
  app/                 route files Next requires here (a few lines each)
  package.json         npm requires it here (also holds the PostCSS config)
  next.config.ts       Next requires it here (one line, loads platform/next.config.ts)
```

Each section has an `index.ts` entry and a README. Other sections import only from that entry (`@ui`, `@core`, `@content`, `@platform`), never from a deep path. Lint fails CI on a wrong import.

```mermaid
flowchart LR
  app["app/<br/>routes"] --> ui
  app --> core
  ui["ui<br/>pages, sections, widgets"] --> core["core<br/>hooks, scroll, SEO builders"]
  ui --> content
  core --> content["content<br/>copy, legal, SEO data, media, fonts"]
  platform["platform<br/>configs, headers, tests"] -.-> app
  platform -.-> ui
  platform -.-> core
  platform -.-> content
```

Arrows mean "imports from". Data flows the other way:
- content holds the words, media and SEO facts;
- core turns them into metadata, structured data and browser behaviour;
- ui renders them;
- app maps URLs to ui pages.

## Run it

```bash
cd website
npm ci
npm run dev          # http://localhost:3000
```

## Test it

```bash
npm run lint         # includes the section boundary rule
npm run typecheck
npm test             # unit and component tests (Vitest)
npm run build
npm run test:e2e     # e2e, SEO, accessibility on desktop and mobile (Playwright, needs a build)
npm run test:all     # all of the above in order
npm run lhci         # Lighthouse budgets (needs a Chrome, see CLAUDE.md)
```

## Deploy

- Every push and pull request runs `ci.yml`: lint, typecheck, unit tests, build, e2e and Lighthouse.
- A pull request also gets a Netlify preview link, posted as a comment.
- A push to `main` runs the full CI, then deploys to production only if it passes.
- Day-to-day work happens on `founder` and reaches `main` through a pull request.

## Before launch

`website/content/legal.ts` still has `[[ PLACEHOLDER ]]` values (company name, address, providers). Until they are filled, the privacy page is marked `noindex` and left out of the sitemap. Filling them switches both automatically.
