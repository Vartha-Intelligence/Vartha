# Vartha website kit

Everything needed to design and build the Vartha site: a minimal two-page website (Home + live dashboard demo) inspired by zen-browser.app.

## What's here

```
vartha-website-kit/
├── README.md                        you are here
├── 01-claude-design-prompt.md       paste this into Claude Design
├── 02-website-brief.md              sitemap, copy for every section, brand, imagery
├── 03-dashboard-demo-spec.md        how the /demo dashboard works
├── 04-build-and-integration.md      for Claude Code: setup, components, gotchas
├── brand/
│   ├── vartha-logo-dark.png         your wordmark logo
│   ├── vartha-mark.png              your grid mark
│   ├── vartha-mark-dark.svg         mark redrawn as SVG, for dark backgrounds
│   ├── vartha-mark-light.svg        mark for light backgrounds
│   ├── vartha-app-icon.svg          home-screen / favicon icon
│   └── tokens.css                   colours, fonts, chart colours (Tailwind v4)
├── components/ui/
│   ├── scroll-expansion-hero.tsx    21st.dev hero, adapted for Vartha
│   ├── generative-tree.tsx          21st.dev tree, fixed
│   └── generative-tree-utils/
│       └── generative-tree-source.ts   the file 21st.dev left out
├── demo/
│   └── demo-data.json               sample dashboards for 11 industries
└── references/
    ├── zen-01 ... zen-05.png        your Zen screenshots
    └── component-*.png              the two components rendering (placeholder content)
```

## Order of work

1. **Claude Design.** Upload `brand/` as the design system (optional). Start a project, attach the files listed at the top of `01-claude-design-prompt.md`, paste the prompt. Iterate with the follow-up prompts.
2. **Hand off to Claude Code.** Use Claude Design's handoff. Give Claude Code this whole folder and point it at `04-build-and-integration.md`.
3. **Fill the gaps.** Paintings into `public/art/`, booking link, contact email, domain.
4. **Deploy.** Netlify or Vercel.

## Decisions baked in

- Pages: Home + `/demo`.
- Main call to action: book a 20-minute call.
- Demo: industry switcher across real estate, solar, pool cleaning, HVAC, painting, landscaping, chiropractic, med spa, gym, plumbing and electrical, dental clinic.
- Brand colours come from your logo files (charcoal `#1A1917`, cream, brass `#E1AD66`), not the older navy palette.
- Fonts: Newsreader (display) + Archivo (UI), as in the project context.
- Hero headline: "Know your numbers *before* your bank does." (alternates in the brief).
- No prices on the site yet.

## Still open

Domain · booking link (Cal.com or Calendly) · contact email / WhatsApp number · whether to show pricing · the setup-time claim in the FAQ.
