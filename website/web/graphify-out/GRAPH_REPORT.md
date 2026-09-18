# Graph Report - web  (2026-09-18)

## Corpus Check
- 65 files · ~201,930 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 471 nodes · 668 edges · 53 communities (22 shown, 31 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 35 edges (avg confidence: 0.87)
- Token cost: 0 input · 151,817 output

## Community Hubs (Navigation)
- Redesign Docs & Demo Build
- Homepage Sections (Live)
- NPM Dependencies
- V1 Design Brief & Sections
- Reference-Site Homepage
- Dev Dependencies
- TypeScript Compiler Config
- shadcn/ui Config
- TypeScript Config (Ref Site)
- Reference-Site TS Config
- Privacy Page & Legal Data
- Demo Video Build Tooling
- Legal/Privacy Compliance Checklist
- Brand Mark Components
- Reference-Site Generative Tree
- Automation Services Catalog
- Root Layout & Fonts
- Brand Copy & Hero Assets
- Reference-Site Layout & Fonts
- Hero Dashboard Preview Content
- App Icon Design Tokens
- Demo Render Script
- Next.js Security Config
- ESLint Config
- PostCSS Config
- Reference-Site ESLint Config
- Reference-Site Next Config
- Reference-Site PostCSS Config
- Home Page Route
- Dashboard Activity Feed
- Home Screen Install Card
- Dashboard Bottom CTA
- Dashboard Controls Row
- Dashboard Conversion Funnel
- Dashboard KPI Tiles
- Dashboard Lead Sources Chart
- Dashboard Revenue Chart
- UI Component Path Convention
- Public Image Assets Setup
- V1 Tech Stack Choice
- Vartha Mark Asset
- Vartha Dark Logo Asset
- Vartha Dark Mark Asset
- Vartha Light Mark Asset
- Vartha Logo Mark Asset
- Vartha App Icon Asset
- Hero Halfway State Preview
- Zen Browser Hero Reference
- Zen Hero Media Reference
- Zen Feature List Reference
- Zen Core Values Reference
- Zen Footer Reference

## God Nodes (most connected - your core abstractions)
1. `Claude Code Revision Prompt v2` - 27 edges
2. `Vartha Website Brief v2` - 22 edges
3. `Vartha Website Kit README` - 22 edges
4. `Claude Design Prompt: Vartha Website` - 18 edges
5. `compilerOptions` - 16 edges
6. `compilerOptions` - 16 edges
7. `Demo Videos: How They're Made` - 16 edges
8. `Claude Code Prompt v3 (font + slower scroll)` - 16 edges
9. `useCoarse()` - 13 edges
10. `Claude Design Prompt v2` - 13 edges

## Surprising Connections (you probably didn't know these)
- `How It Works Section` --semantically_similar_to--> `Sync Line ("Synced from Google Sheet")`  [INFERRED] [semantically similar]
  02-website-brief.md → 03-dashboard-demo-spec.md
- `The Name + Final CTA Section` --references--> `GenerativeTree()`  [EXTRACTED]
  02-website-brief.md → components/ui/generative-tree.tsx
- `Sticky Nav Section` --shares_data_with--> `ScrollExpandMedia()`  [EXTRACTED]
  02-website-brief.md → components/ui/scroll-expansion-hero.tsx
- `DashboardPreview component (v1, removed in v2)` --semantically_similar_to--> `DemoVideo component`  [INFERRED] [semantically similar]
  context_website_draft1.md → 01-claude-code-revision-prompt.md
- `Build and Integration Guide` --references--> `generativeTreeSource`  [EXTRACTED]
  04-build-and-integration.md → components/ui/generative-tree-utils/generative-tree-source.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cursor-reactive interaction system across every section** — concept_gridbackdrop, concept_cursorfollowhero, concept_splitgridsection, concept_linehover_css, concept_linkdraw_css, concept_btn_css, concept_reveal_component [EXTRACTED 1.00]
- **Cross-border privacy/legal compliance checklist** — concept_gdpr_eu_article_27, concept_uk_gdpr_representative, concept_dpa, concept_scc_transfer, concept_uk_idta, concept_uae_pdpl, concept_saudi_pdpl, concept_dpo [EXTRACTED 1.00]
- **v3 slower-scroll-with-stop-points mechanism** — concept_smoothscroll_component, concept_hold_component, concept_scrollexpandmedia, concept_nav_component [EXTRACTED 1.00]
- **After the Dashboard Tabs and Their Linked Services** — 02_website_brief_after_dashboard_section, 02_website_brief_voice_ai, 02_website_brief_speed_to_lead, 02_website_brief_lead_reactivation, 02_website_brief_google_review_agent, 02_website_brief_ads [EXTRACTED 1.00]
- **Components Forming the /demo Dashboard Layout** — 03_dashboard_demo_spec_kpi_tiles, 03_dashboard_demo_spec_revenue_chart, 03_dashboard_demo_spec_leads_by_source, 03_dashboard_demo_spec_funnel, 03_dashboard_demo_spec_activity_feed, 03_dashboard_demo_spec_alerts, 02_website_brief_demo_page [EXTRACTED 1.00]
- **21st.dev Kit Components Integrated via Build Guide** — components_ui_scroll_expansion_hero_scrollexpandmedia, components_ui_generative_tree_generativetree, components_ui_generative_tree_utils_generative_tree_source_generativetreesource, 04_build_and_integration_doc [EXTRACTED 1.00]

## Communities (53 total, 31 thin omitted)

### Community 0 - "Redesign Docs & Demo Build"
Cohesion: 0.07
Nodes (62): Claude Code Revision Prompt v2, base.css shared demo look, common.js shared timing helpers, Demo Videos: How They're Made, render.mjs (renders demos to ./out), Vartha Website Brief v2, Claude Design Prompt v2, Archivo (body/UI font) (+54 more)

### Community 1 - "Homepage Sections (Live)"
Cohesion: 0.08
Nodes (30): Faq(), Footer(), FOOTER_LINKS, Grow(), ICONS, Services(), Steps(), Heading() (+22 more)

### Community 2 - "NPM Dependencies"
Cohesion: 0.05
Nodes (38): clsx, lenis, dependencies, clsx, lenis, lucide-react, next, react (+30 more)

### Community 3 - "V1 Design Brief & Sections"
Cohesion: 0.07
Nodes (33): Claude Design Prompt: Vartha Website, Vartha Brand Tokens (colours, type), The Harvesters (Bruegel, 1565), /demo Live Dashboard Demo Page, Demo Teaser Section, Vartha Website Brief, FAQ Section, Footer Section (+25 more)

### Community 4 - "Reference-Site Homepage"
Cohesion: 0.10
Nodes (25): Faq(), Footer(), Grow(), ICONS, Services(), Steps(), go(), Mark() (+17 more)

### Community 5 - "Dev Dependencies"
Cohesion: 0.10
Nodes (26): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+18 more)

### Community 6 - "TypeScript Compiler Config"
Cohesion: 0.11
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 7 - "shadcn/ui Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 8 - "TypeScript Config (Ref Site)"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "Reference-Site TS Config"
Cohesion: 0.14
Nodes (15): reference-site, exclude, include, **/*.mts, **/*.ts, **/*.tsx, exclude, include (+7 more)

### Community 10 - "Privacy Page & Legal Data"
Cohesion: 0.20
Nodes (13): Blocks(), metadata, PrivacyPage(), renderText(), collectText(), EFFECTIVE_DATE, LEGAL_PLACEHOLDERS, LegalBlock (+5 more)

### Community 11 - "Demo Video Build Tooling"
Cohesion: 0.14
Nodes (13): dependencies, @fontsource/archivo, @fontsource-variable/bricolage-grotesque, playwright, name, private, scripts, render (+5 more)

### Community 12 - "Legal/Privacy Compliance Checklist"
Cohesion: 0.15
Nodes (13): lib/content.ts (copy + BOOKING_URL), CookieSettings component, Data processing agreement (DPA) template, Data Protection Officer (DPO) requirement, EU Article 27 representative requirement, lib/legal.ts (/privacy page data), Saudi PDPL registration/filing question, EU Standard Contractual Clauses / transfer impact assessment (+5 more)

### Community 13 - "Brand Mark Components"
Cohesion: 0.31
Nodes (6): Logo(), Mark(), MarkProps, Wordmark(), LINKS, cn()

### Community 14 - "Reference-Site Generative Tree"
Cohesion: 0.36
Nodes (7): buildFocusedDocument(), clamp(), GENERATIVE_TREE_DEFAULTS, GenerativeTree(), GenerativeTreeProps, safeColor(), generativeTreeSource

### Community 15 - "Automation Services Catalog"
Cohesion: 0.25
Nodes (8): Meta and Google Ads (service), After the Dashboard Section, Fjord/Mountain Landscape (Gude or Bierstadt), Google Review Agent (service), Lead Reactivation (service), Speed to Lead / WhatsApp & DM AI / Website Widget (service), Voice AI (service), Alerts (with "what we'd do")

### Community 16 - "Root Layout & Fonts"
Cohesion: 0.33
Nodes (4): archivo, bricolage, metadata, CookieSettings()

### Community 17 - "Brand Copy & Hero Assets"
Cohesion: 0.33
Nodes (7): "11 industries" Label, Kautilya's Arthashastra Reference Copy, "Book a 20-minute call" CTA Button, Dark Starfield Background Pattern, Generative Tree Hero Screenshot, "Grow what you can see." Tagline, Vārttā Brand Name

### Community 18 - "Reference-Site Layout & Fonts"
Cohesion: 0.40
Nodes (3): archivo, metadata, newsreader

### Community 19 - "Hero Dashboard Preview Content"
Cohesion: 0.60
Nodes (5): Collapsed Dashboard Preview Card, Hero Headline: Know your numbers before your bank does, Hero Start State, Integration Row: Stripe, QuickBooks, HubSpot, Scroll Cue and Skip Intro Control

### Community 20 - "App Icon Design Tokens"
Cohesion: 0.50
Nodes (4): Vartha App Icon Mark, App Icon Cream Stroke Color (#F3F1EC), App Icon Dark Background Color (#1A1917), App Icon Gold Accent Color (#E1AD66)

## Ambiguous Edges - Review These
- `Build and Integration Guide` → `demo-data.json (DemoData sample dataset)`  [AMBIGUOUS]
  04-build-and-integration.md · relation: references

## Knowledge Gaps
- **182 isolated node(s):** `MarkProps`, `eslintConfig`, `config`, `components`, `hooks` (+177 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Build and Integration Guide` and `demo-data.json (DemoData sample dataset)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **Why does `Claude Design Prompt: Vartha Website` connect `V1 Design Brief & Sections` to `Automation Services Catalog`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `GenerativeTree()` connect `V1 Design Brief & Sections` to `Homepage Sections (Live)`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Dependencies` to `NPM Dependencies`, `Demo Video Build Tooling`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Claude Code Revision Prompt v2` (e.g. with `Vartha Website Brief v2` and `fjord-mountains painting (removed art asset)`) actually correct?**
  _`Claude Code Revision Prompt v2` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 11 inferred relationships involving `Claude Design Prompt: Vartha Website` (e.g. with `After the Dashboard Section` and `Demo Teaser Section`) actually correct?**
  _`Claude Design Prompt: Vartha Website` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `MarkProps`, `eslintConfig`, `config` to the rest of the system?**
  _182 weakly-connected nodes found - possible documentation gaps or missing edges._