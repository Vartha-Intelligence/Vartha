# content

Words, data and assets. Edit copy here, not in components.

- `copy.ts`: booking URL, nav and footer links, media paths, services, steps, FAQ
- `legal.ts`: privacy policy text, `[[ PLACEHOLDER ]]` list, `warnLegalPlaceholders()`
- `seo.ts`: titles, descriptions, Open Graph and Twitter tags per route
- `fonts.ts` and `fonts/`: self-hosted Archivo and Bricolage Grotesque

Images and videos live in `website/public/media/`. Next.js only serves static files from `public/`, so they cannot move here. `MEDIA` in `copy.ts` is the one place that names them.

**Exports** (`index.ts`): every constant above, `fontVariables`, `homeMetadata`, `privacyMetadata`, `siteMetadata`.

**Imports from**: nothing in the project.

**Used by**: `app`, `ui`, `core`, `platform/tests`.
