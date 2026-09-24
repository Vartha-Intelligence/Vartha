# Vartha website: Netlify deployment context

Summary of the session that got the Vartha website deploying on Netlify (Sept 19-20, 2026).

## Setup

- **Repo:** https://github.com/raudhra/Vartha (local: `~/Documents/Vartha`)
- **Site code:** `website/web`, a Next.js 16.3.5 app (App Router, Turbopack, TypeScript)
- **Routes:** `/`, `/privacy`, `/_not-found`, `/icon.svg`, all static (prerendered)
- **Netlify project:** renamed from `lively-brigadeiros-95db62` to `vartha-intelligence`
- **Live URL:** https://vartha-intelligence.netlify.app (no `www.`)
- **Branches:** day-to-day work happens on `founder`; Netlify production deploys from `main`
- **Visibility:** the Netlify project was set to Private by default. Click "Make public" in the Netlify toolbar so others can view it.

## Final `netlify.toml` (repo root)

```toml
[build]
  base = "website/web"
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

`@netlify/plugin-nextjs` is also installed as a devDependency in `website/web/package.json`.

## Problems hit and fixes

| # | Symptom | Cause | Fix |
|---|---------|-------|-----|
| 1 | Build failed: `No url found for submodule path 'Brand Pack/Vartha' in .gitmodules` | `Brand Pack/Vartha` had its own `.git` folder, so Git tracked it as a submodule with no URL | `git rm --cached "Brand Pack/Vartha"`, deleted the nested `.git`, re-added the folder as normal files, committed |
| 2 | Build passed, site showed Netlify "Page not found" | Netlify was publishing the repo root, which has no `index.html` | Added `netlify.toml` pointing at `website/web` |
| 3 | Fixes had no effect | Commits were on `founder`, Netlify deploys `main` | Merged `founder` into `main` |
| 4 | `git push origin main` rejected (fetch first / non-fast-forward) | Remote `main` had commits the local branch didn't | `git config pull.rebase false`, then `git pull origin main`, merge, push |
| 5 | Still 404 after building Next.js | `.next` was uploaded raw; the Netlify Next.js adapter never ran (log showed `0 new function(s) to upload`) | Added `@netlify/plugin-nextjs` to toml and devDependencies |
| 6 | Redeploy still 404 on same commit `64643c4` | Adapter commit existed only on local `founder`, never pushed or merged | Push `founder`, merge into `main`, push `main` |
| 7 | Chrome `NET::ERR_CERT_COMMON_NAME_INVALID` | Visited `www.vartha-intelligence.netlify.app`; the `*.netlify.app` cert doesn't cover `www.` subdomains | Use `https://vartha-intelligence.netlify.app` without `www.` |

## How to check a deploy is healthy

In the Netlify deploy log:

- The header shows the **new commit hash**, not the previous one
- The Building step includes a `@netlify/plugin-nextjs` section
- The Deploying step says **at least 1 function** uploaded, not 0

## Deploy workflow (current)

```bash
# on founder
git add . && git commit -m "..." && git push origin founder
git checkout main
git pull origin main
git merge founder
git push origin main
git checkout founder
```

**Simpler option:** set Netlify's production branch to `founder` (Project configuration > Build & deploy > Continuous deployment > Branches). Then a plain push from `founder` deploys, with no merging.

## Open items

- Confirm the latest deploy (with the adapter) loads correctly at the live URL
- Make the Netlify project public
- `lib/legal.ts` still has 13 placeholders (booking tool, effective date, email/hosting/model/voice AI providers, legal entity name, privacy email, registered address, registration number, retention period, EU/UK representatives). The build warns about them on every deploy
- Consider a custom domain (e.g. `vartha.com`) via Domain management > Add a domain. Netlify handles HTTPS for apex and `www`
- Make sure `node_modules` is in `.gitignore` and not committed
- Optionally set the Netlify production branch to `founder`