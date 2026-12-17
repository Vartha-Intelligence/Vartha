# Vartha

The marketing site for Vartha, a done-for-you business intelligence and automation service for owner-run businesses. Live at [vartha.tech](https://vartha.tech).

It is a single page with two demo videos plus a privacy page. It is built with Next.js 16 (App Router, Turbopack), React 19, TypeScript and Tailwind CSS 4, and hosted on Netlify.

## Layout

```
.github/workflows/   ci.yml (tests), netlify-deploy.yml (previews + production)
netlify.toml         Netlify build settings
website/             the site
  app/               route files only: metadata + a page from @ui
  ui/                pages, sections, widgets, brand marks, CSS
  core/              hooks and scroll logic
  content/           copy, legal text, SEO data, fonts
  platform/          security headers, lint/test configs, tests
  public/media/      images and videos (Next serves files from here)
```

Each section has an `index.ts` entry and a README. Other sections import only from that entry (`@ui`, `@core`, `@content`, `@platform`), never from a deep path. Lint fails on a wrong import.

```mermaid
flowchart LR
  app["app/<br/>routes"] --> ui
  ui["ui<br/>pages, sections, widgets"] --> core["core<br/>hooks, scroll events"]
  ui --> content
  core --> content["content<br/>copy, legal, SEO, fonts"]
  app --> content
  platform["platform<br/>headers, configs, tests"] -.-> app
  platform -.-> ui
  platform -.-> core
  platform -.-> content
  public[("public/media")] -. "paths in content/copy.ts" .- content
```

Arrows mean "imports from". Data flows the other way: content holds the words and settings, core turns browser state into values, ui renders them and app serves them.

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
npm test             # unit and component tests
npm run build
npm run test:e2e     # e2e, SEO, accessibility on desktop and mobile (needs a build)
npm run test:all     # all of the above in order
npm run lhci         # Lighthouse budgets (needs a Chrome, see CLAUDE.md)
```

## Deploy

- Every push and pull request runs `ci.yml`.
- A pull request also gets a Netlify preview link, posted as a comment.
- A push to `main` runs the full CI, then deploys to production only if it passes.
- Day-to-day work happens on `founder` and reaches `main` through a pull request.
