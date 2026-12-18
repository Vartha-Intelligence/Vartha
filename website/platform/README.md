# platform

Build settings, tooling and tests.

- `next.config.ts`: Next settings (inline CSS, tsconfig path, video asset rule, headers)
- `security-headers.ts`: CSP and security headers
- `tsconfig.json`: TypeScript settings and the `@ui`, `@core`, `@content`, `@platform` aliases
- `eslint.config.mjs`: lint rules, including the section boundary rule
- `vitest.config.mts`, `tests/unit/`: unit and component tests (Vitest, React Testing Library)
- `playwright.config.ts`, `tests/e2e/`: e2e, SEO and axe accessibility tests against the production build
- `lighthouserc.json`: Lighthouse CI budgets. LCP < 2.5s, CLS < 0.1 and performance >= 90 fail CI. TBT < 200ms only warns: on GitHub runners it swings 150-560ms for the same commit, and this check gates production deploys. The performance score already weighs TBT at 30%.
- `.nvmrc`: Node version for CI and deploys

**Files outside the four sections, and why**
- `website/package.json` and `package-lock.json`: npm only reads them from the project root. The PostCSS config lives inside `package.json`.
- `website/next.config.ts`: Next only reads its config from the project root. It is one line that loads `platform/next.config.ts`.
- `website/app/`: Next only finds routes in `app/`. Each file is a few lines: metadata from `@core`/`@content` and a page from `@ui`.
- `.github/workflows/` and `netlify.toml`: GitHub and Netlify read them from the repo root.

**Exports** (`index.ts`): `securityHeaders`.

**Imports from**: any section, through its entry.

**Used by**: `next.config.ts`, CI.
