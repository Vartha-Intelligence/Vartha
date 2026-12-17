# content

Words, data and assets. Edit copy here, not in components.

- `copy.ts`: all page copy (hero, sections, nav, footer, privacy and 404 labels), booking URL, links, services, steps, FAQ
- `legal.ts`: privacy policy text, the `[[ PLACEHOLDER ]]` list, `warnLegalPlaceholders()`
- `seo.ts`: `SITE` (name, URL, logo, OG image) and `PAGES` (path, title, description, indexable) for every route
- `media.ts` and `media/`: every image and video, imported so Next serves them with hashed, long-cached URLs
- `fonts.ts` and `fonts/`: self-hosted Archivo and Bricolage Grotesque
- `media-types.d.ts`: lets TypeScript import images and `.mp4`/`.webm` files

To add an image or video: put it in `media/`, import it in `media.ts`, and add it to `MEDIA`. A unit test fails if a file in `media/` is never imported.

**Exports** (`index.ts`): every constant above, `MEDIA`, `fontVariables`, `PAGES`, `SITE`, `NOT_FOUND`, and the `Page`, `VideoSources` and legal types.

**Imports from**: nothing in the project.

**Used by**: `app`, `ui`, `core`, `platform/tests`.
