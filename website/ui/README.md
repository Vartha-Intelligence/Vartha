# ui

Everything the visitor sees: pages, page sections, interactive widgets, the logo marks and global CSS.

- `pages/`: `root-layout.tsx` (html, body, fonts, globals.css), `home.tsx`, `privacy.tsx`, `not-found.tsx`
- `sections/`: one file per home page section (nav, services, steps, faq, grow, footer) plus the shared `heading.tsx`
- `widgets/`: scroll-expansion hero, cursor-follow hero, split grid, demo video, generative tree, grid backdrop, reveal, hold, smooth scroll
- `brand/`: `mark.tsx`, `interactive-mark.tsx`
- `seo/json-ld.tsx`: renders structured data built by `@core`
- `styles/globals.css`: Tailwind import, theme tokens (colours, fonts), shared hover and reveal CSS

**Exports** (`index.ts`): `RootLayout`, `HomePage`, `PrivacyPage`, `NotFoundPage`, and the sections and widgets the tests render.

**Imports from**: `@core` (hooks, scroll events, JSON-LD) and `@content` (copy, media, legal, fonts). Inside ui, use relative paths. Never import `@ui` from inside ui.

**Used by**: `app/` route files and `platform/tests`.
