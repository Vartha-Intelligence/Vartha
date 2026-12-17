# platform

Build settings, tooling and tests.

- `security-headers.ts`: CSP and security headers, applied by `next.config.ts`
- `eslint.config.mjs`: lint rules, including the section boundary rule
- `vitest.config.mts`, `tests/unit/`: unit and component tests (Vitest, React Testing Library)
- `playwright.config.ts`, `tests/e2e/`: e2e, SEO and axe accessibility tests against the production build
- `lighthouserc.json`: Lighthouse CI budgets

These files must stay at the website root because the tools only look for them there: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs` (one line that loads the one here), `.nvmrc`, `app/` and `public/`. The CI and deploy config must stay at the repo root: `.github/workflows/` and `netlify.toml`.

**Exports** (`index.ts`): `securityHeaders`.

**Imports from**: any section, through its entry.

**Used by**: `next.config.ts`.
