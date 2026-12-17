# Vartha

One-page marketing site for Vartha, a done-for-you revenue dashboard and automation agency for small businesses. Repo: `Vartha-Intelligence/Vartha` (`raudhra/Vartha` redirects here). Business context: `Contexts/vartha-project-context.md`.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 5 (strict), Tailwind CSS 4 (`@theme` tokens in `globals.css`, no tailwind config file).
- Fonts are self-hosted with `next/font/local`. No Google requests at runtime.
- Tests: Vitest and React Testing Library (unit), Playwright (e2e, SEO, axe accessibility), Lighthouse CI (performance budgets).

## Hosting and deploy

- Hosted on Netlify. Custom domain `vartha.tech`. `netlify.toml` (repo root, base `website/web`) and `@netlify/plugin-nextjs` are live, so don't delete them.
- `.github/workflows/ci.yml` runs lint, typecheck, unit, build, e2e and Lighthouse on every push and PR.
- `.github/workflows/netlify-deploy.yml`:
  - On a PR it deploys a preview to `pr-<n>--charming-narwhal-ca27ff.netlify.app`.
  - On a push to `main` it runs CI first, then deploys to production.
- Branches:
  - `main` is production. Never commit to it or push to it.
  - `founder` is for day-to-day work.
  - Revamp work happens on `revamp` and goes to `founder` through a PR.
- Strict CSP and security headers are set in `next.config.ts`. Add any new external origin there, or it gets blocked.

Next 16 differs from older versions. Check `website/web/node_modules/next/dist/docs/` before using an unfamiliar API.

## Commands (run from `website/web/`, npm only)

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # unit
npm run build
npm run test:e2e   # needs a build; starts next start itself
npm run test:all   # everything above in order
npm run lhci       # Lighthouse CI against the build
```

Locally, `lhci` needs a Chrome. Use Playwright's: `CHROME_PATH=$(node -e 'console.log(require("playwright").chromium.executablePath())') npm run lhci`.

A change is done when lint, typecheck, unit, build and e2e all pass.

## Folder layout

```
.github/workflows/   ci.yml, netlify-deploy.yml
netlify.toml         Netlify build config
Brand Pack/ Media/   brand source files (not served)
Contexts/ Prompts/   business docs and client prompts
Excel Files/         sample client data
website/web/         the site (everything deployed lives here)
```

`website/web/` is being restructured into `ui/`, `core/`, `content/` and `platform/` (see the root README once Phase 2 lands).

## Rules

1. Only `revamp` gets commits. Commit in small, revertable chunks. Commit messages are plain English, with no em dashes and no filler.
2. Prove a thing is unused before deleting it. Check imports, dynamic and string references, `public/` paths, config, workflows and CSP. List every deletion in the phase report.
3. Copy, legal text and SEO data live in the content layer, not in components.
4. Colours and fonts come from the theme tokens. In new code, use tokens, not raw hex.
5. Reuse before writing. Smallest change that works. No speculative abstractions.
6. Accessibility and performance are required:
   - Animations respect `prefers-reduced-motion`.
   - Everything works from the keyboard, with visible focus.
   - Meaningful images have alt text. Decorative ones get `alt=""`.
   - Videos play only while on screen. Phones get the 720p files.
7. Check visual changes at 1440px and at 390px, and with touch.
8. Every change that touches the build or deploy also updates the workflows and `netlify.toml`, and is called out.
9. Use Graphify (`website/web/graphify-out/`) before reading source. Never read `node_modules`, `.next`, lockfiles or minified files.
10. Docs and copy are plain and direct. No hype, no em dashes.
