# core

Logic shared by the UI that is not markup: browser hooks and the scroll coordination between the hero, the nav and smooth scrolling.

- `use-in-view.ts`: `useInView(ref)`, true while an element is on screen
- `use-coarse.ts`: `useCoarse()`, true on touch or narrow screens
- `scroll.ts`: `SCROLL_EVENTS` (window event names) and `goToSection(href)`
- `seo.ts`: turns `content/seo.ts` into Next metadata (`siteMetadata`, `pageMetadata`, `notFoundMetadata`), `robots()`, `sitemap()` and JSON-LD (`homeJsonLd`, `pageJsonLd`)

The site has no backend, so there is no database or API code yet. If one is added, it goes here (for example `core/db/` with functions like `getLeads()`), and ui only calls those functions.

**Exports** (`index.ts`): `useInView`, `useCoarse`, `SCROLL_EVENTS`, `goToSection` and the SEO builders above.

**Imports from**: `@content` only.

**Used by**: `app` (metadata, robots, sitemap), `ui`, `platform/tests`.
