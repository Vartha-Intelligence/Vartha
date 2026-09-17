# Graph Report - web  (2026-09-17)

## Corpus Check
- 57 files · ~169,508 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 314 nodes · 430 edges · 45 communities (14 shown, 31 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.86)
- Token cost: 0 input · 991,811 output

## Community Hubs (Navigation)
- Dashboard Chart Components
- Project Docs & Brief
- Home Page Sections
- Demo Page & Brand
- TypeScript Config
- Dev Dependencies
- Runtime Dependencies
- shadcn Component Config
- After-Dashboard Services
- After-Dashboard Tabs UI
- Tree Section Copy
- Root Layout & Fonts
- Hero Start State Copy
- App Icon Colors
- ESLint Config
- Next.js Config
- PostCSS Config
- Home Page Route
- Activity Feed
- Add To Home Screen
- Demo Bottom CTA
- Demo Controls Row
- Conversion Funnel
- KPI Tiles
- Leads By Source
- Revenue Chart
- UI Path Convention
- Image Setup
- Tech Stack
- Vartha Mark PNG
- Vartha Logo Dark
- Vartha Mark Dark SVG
- Vartha Mark Light SVG
- Vartha Logo Mark
- Fjord Mountains Art
- Gleaners Hills Art
- Hero Harvest Art
- Public App Icon
- Kit Folder Structure
- Hero Halfway Screenshot
- Zen Hero Reference
- Zen Hero Media Reference
- Zen Feature List Reference
- Zen Core Values Reference
- Zen Footer Reference

## God Nodes (most connected - your core abstractions)
1. `cn()` - 37 edges
2. `Claude Design Prompt: Vartha Website` - 21 edges
3. `compilerOptions` - 16 edges
4. `DashboardPreview()` - 10 edges
5. `GenerativeTree()` - 9 edges
6. `Vartha Website Kit README` - 9 edges
7. `Build and Integration Guide` - 8 edges
8. `Button()` - 7 edges
9. `ScrollExpandMedia()` - 7 edges
10. `include` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Claude Design Prompt: Vartha Website` --references--> `DashboardPreview()`  [EXTRACTED]
  01-claude-design-prompt.md → components/dashboard/dashboard-preview.tsx
- `Dashboard Demo Spec` --references--> `DashboardPreview()`  [EXTRACTED]
  03-dashboard-demo-spec.md → components/dashboard/dashboard-preview.tsx
- `Build and Integration Guide` --references--> `DashboardPreview()`  [EXTRACTED]
  04-build-and-integration.md → components/dashboard/dashboard-preview.tsx
- `The Name + Final CTA Section` --references--> `GenerativeTree()`  [EXTRACTED]
  02-website-brief.md → components/ui/generative-tree.tsx
- `Sticky Nav Section` --shares_data_with--> `ScrollExpandMedia()`  [EXTRACTED]
  02-website-brief.md → components/ui/scroll-expansion-hero.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **After the Dashboard Tabs and Their Linked Services** — 02_website_brief_after_dashboard_section, 02_website_brief_voice_ai, 02_website_brief_speed_to_lead, 02_website_brief_lead_reactivation, 02_website_brief_google_review_agent, 02_website_brief_ads [EXTRACTED 1.00]
- **21st.dev Kit Components Integrated via Build Guide** — components_ui_scroll_expansion_hero_scrollexpandmedia, components_ui_generative_tree_generativetree, components_ui_generative_tree_utils_generative_tree_source_generativetreesource, components_dashboard_dashboard_preview_dashboardpreview, 04_build_and_integration_doc [EXTRACTED 1.00]
- **Components Forming the /demo Dashboard Layout** — 03_dashboard_demo_spec_kpi_tiles, 03_dashboard_demo_spec_revenue_chart, 03_dashboard_demo_spec_leads_by_source, 03_dashboard_demo_spec_funnel, 03_dashboard_demo_spec_activity_feed, 03_dashboard_demo_spec_alerts, 02_website_brief_demo_page [EXTRACTED 1.00]

## Communities (45 total, 31 thin omitted)

### Community 0 - "Dashboard Chart Components"
Cohesion: 0.08
Nodes (34): CustomTooltip(), RevenueChart(), Sparkline(), ActivityFeed(), ALERT_COLOR, ALERT_ICON, Alerts(), CompactPreview() (+26 more)

### Community 1 - "Project Docs & Brief"
Cohesion: 0.10
Nodes (33): Claude Design Prompt: Vartha Website, Vartha Brand Tokens (colours, type), The Harvesters (Bruegel, 1565), /demo Live Dashboard Demo Page, Demo Teaser Section, Vartha Website Brief, FAQ Section, Footer Section (+25 more)

### Community 2 - "Home Page Sections"
Cohesion: 0.09
Nodes (19): Faq(), FAQS, COLUMNS, Footer(), GrowSection(), Hero(), INTEGRATIONS, HowItWorks() (+11 more)

### Community 3 - "Demo Page & Brand"
Cohesion: 0.14
Nodes (22): Logo(), Mark(), MarkProps, Wordmark(), DashboardPreview(), DemoView(), PaymentToast(), PhoneFrame() (+14 more)

### Community 4 - "TypeScript Config"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 5 - "Dev Dependencies"
Cohesion: 0.07
Nodes (27): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, playwright, tailwindcss, @tailwindcss/postcss (+19 more)

### Community 6 - "Runtime Dependencies"
Cohesion: 0.07
Nodes (27): class-variance-authority, clsx, framer-motion, lucide-react, next, dependencies, class-variance-authority, clsx (+19 more)

### Community 7 - "shadcn Component Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 8 - "After-Dashboard Services"
Cohesion: 0.25
Nodes (8): Meta and Google Ads (service), After the Dashboard Section, Fjord/Mountain Landscape (Gude or Bierstadt), Google Review Agent (service), Lead Reactivation (service), Speed to Lead / WhatsApp & DM AI / Website Widget (service), Voice AI (service), Alerts (with "what we'd do")

### Community 9 - "After-Dashboard Tabs UI"
Cohesion: 0.43
Nodes (5): AfterDashboard(), TABS, TabsContent(), TabsList(), TabsTrigger()

### Community 10 - "Tree Section Copy"
Cohesion: 0.33
Nodes (7): "11 industries" Label, Kautilya's Arthashastra Reference Copy, "Book a 20-minute call" CTA Button, Dark Starfield Background Pattern, Generative Tree Hero Screenshot, "Grow what you can see." Tagline, Vārttā Brand Name

### Community 11 - "Root Layout & Fonts"
Cohesion: 0.40
Nodes (3): archivo, metadata, newsreader

### Community 12 - "Hero Start State Copy"
Cohesion: 0.60
Nodes (5): Collapsed Dashboard Preview Card, Hero Headline: Know your numbers before your bank does, Hero Start State, Integration Row: Stripe, QuickBooks, HubSpot, Scroll Cue and Skip Intro Control

### Community 13 - "App Icon Colors"
Cohesion: 0.50
Nodes (4): Vartha App Icon Mark, App Icon Cream Stroke Color (#F3F1EC), App Icon Dark Background Color (#1A1917), App Icon Gold Accent Color (#E1AD66)

## Ambiguous Edges - Review These
- `Build and Integration Guide` → `demo-data.json (DemoData sample dataset)`  [AMBIGUOUS]
  04-build-and-integration.md · relation: references

## Knowledge Gaps
- **152 isolated node(s):** `archivo`, `newsreader`, `metadata`, `$schema`, `style` (+147 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Build and Integration Guide` and `demo-data.json (DemoData sample dataset)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **Why does `DashboardPreview()` connect `Demo Page & Brand` to `Dashboard Chart Components`, `Project Docs & Brief`, `Home Page Sections`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Why does `Claude Design Prompt: Vartha Website` connect `Project Docs & Brief` to `After-Dashboard Services`, `Demo Page & Brand`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Why does `cn()` connect `Demo Page & Brand` to `Dashboard Chart Components`, `After-Dashboard Tabs UI`, `Home Page Sections`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `Claude Design Prompt: Vartha Website` (e.g. with `After the Dashboard Section` and `Demo Teaser Section`) actually correct?**
  _`Claude Design Prompt: Vartha Website` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `archivo`, `newsreader`, `metadata` to the rest of the system?**
  _152 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dashboard Chart Components` be split into smaller, more focused modules?**
  _Cohesion score 0.07665505226480836 - nodes in this community are weakly interconnected._