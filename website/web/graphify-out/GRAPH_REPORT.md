# Graph Report - web  (2026-09-20)

## Corpus Check
- 135 files · ~202,555 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 595 nodes · 784 edges · 78 communities (32 shown, 46 thin omitted)
- Extraction: 91% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.82)
- Token cost: 1,460,671 input · 0 output

## Community Hubs (Navigation)
- Project Docs & Demo Tooling
- Main Site Page Components
- Reference Site Page Components
- Design Prompts & Brand Tokens
- Reference Site Dependencies
- TypeScript Compiler Options
- Reference Site TypeScript Config
- Main Site Dependencies
- Build & Lint Tooling
- shadcn Component Config
- Privacy Page & Legal Content
- Demo Video Source Tooling
- Privacy Compliance Requirements
- Hero Dashboard Preview (Mid-Scroll)
- See It Fix It Hero Section
- Services Section (Hover State)
- Logo & Footer Components
- Hero Landing Screen (Start State)
- Fix It Automation Demo Section
- Reference Site Generative Tree
- Services Catalog
- How It Works Steps Section
- Grow Hero Section (Tree)
- Root Layout & Cookie Settings
- After-Hours Automation Demo
- Brand Etymology & Tree Concept
- Mobile See It Fix It Preview
- Reference Site Root Layout
- Reference Site Automation Poster
- Hero Start State & Integrations
- App Icon Color Tokens
- Demo Video Renderer
- Next.js Config (CSP)
- ESLint Config
- PostCSS Config
- Reference Site ESLint Config
- Reference Site Next Config
- Reference Site PostCSS Config
- Home Page Route
- Activity Feed
- Add to Home Screen Card
- Bottom CTA
- Controls Row
- Conversion Funnel
- KPI Tiles
- Leads by Source Chart
- Revenue Chart
- components/ui Path Convention
- Images Setup
- Tech Stack
- Vartha Mark
- Vartha Logo (Dark)
- Vartha Mark (Dark)
- Vartha Mark (Light)
- Vartha Logo Mark
- Footer & Sticky Nav Preview
- Revenue Stat Card
- Leads by Source Stat Card
- Missed Calls Alert Card
- Automation Card (Missed Call Flow)
- Reply Chat Marketing Card
- Home Screen Marketing Card
- Hero Background Image
- Demo Dashboard Poster
- Vartha App Icon
- Leads by Source Card (dup)
- Missed Calls Alert Card (dup)
- Automation Card (dup)
- Reply Chat Card (dup)
- Home Screen Card (dup)
- Hero Background Image (dup)
- Hero Halfway State
- Zen Browser Hero Reference
- Zen Hero Media Reference
- Zen Feature List Reference
- Zen Core Values Reference
- Zen Browser Footer Reference

## God Nodes (most connected - your core abstractions)
1. `Claude Code Revision Prompt v2` - 27 edges
2. `Vartha Website Brief v2` - 22 edges
3. `Vartha Website Kit README` - 22 edges
4. `Claude Design Prompt: Vartha Website` - 19 edges
5. `compilerOptions` - 16 edges
6. `compilerOptions` - 16 edges
7. `Demo Videos: How They're Made` - 16 edges
8. `Claude Code Prompt v3 (font + slower scroll)` - 16 edges
9. `Claude Design Prompt v2` - 13 edges
10. `Vartha Website Context (Draft 1)` - 12 edges

## Surprising Connections (you probably didn't know these)
- `The Name + Final CTA Section` --references--> `GenerativeTree()`  [EXTRACTED]
  02-website-brief.md → components/ui/generative-tree.tsx
- `Sticky Nav Section` --shares_data_with--> `ScrollExpandMedia()`  [EXTRACTED]
  02-website-brief.md → components/ui/scroll-expansion-hero.tsx
- `DashboardPreview component (v1, removed in v2)` --semantically_similar_to--> `DemoVideo component`  [INFERRED] [semantically similar]
  context_website_draft1.md → 01-claude-code-revision-prompt.md
- `How It Works Section` --semantically_similar_to--> `Sync Line ("Synced from Google Sheet")`  [INFERRED] [semantically similar]
  02-website-brief.md → 03-dashboard-demo-spec.md
- `Build and Integration Guide` --references--> `generativeTreeSource`  [EXTRACTED]
  04-build-and-integration.md → components/ui/generative-tree-utils/generative-tree-source.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cursor-reactive interaction system across every section** — concept_gridbackdrop, concept_cursorfollowhero, concept_splitgridsection, concept_linehover_css, concept_linkdraw_css, concept_btn_css, concept_reveal_component [EXTRACTED 1.00]
- **After the Dashboard Tabs and Their Linked Services** — 02_website_brief_after_dashboard_section, 02_website_brief_voice_ai, 02_website_brief_speed_to_lead, 02_website_brief_lead_reactivation, 02_website_brief_google_review_agent, 02_website_brief_ads [EXTRACTED 1.00]
- **Components Forming the /demo Dashboard Layout** — 03_dashboard_demo_spec_kpi_tiles, 03_dashboard_demo_spec_revenue_chart, 03_dashboard_demo_spec_leads_by_source, 03_dashboard_demo_spec_funnel, 03_dashboard_demo_spec_activity_feed, 03_dashboard_demo_spec_alerts, 02_website_brief_demo_page [EXTRACTED 1.00]
- **21st.dev Kit Components Integrated via Build Guide** — components_ui_scroll_expansion_hero_scrollexpandmedia, components_ui_generative_tree_generativetree, components_ui_generative_tree_utils_generative_tree_source_generativetreesource, components_dashboard_dashboard_preview_dashboardpreview, 04_build_and_integration_doc [EXTRACTED 1.00]
- **Cross-border privacy/legal compliance checklist** — concept_gdpr_eu_article_27, concept_uk_gdpr_representative, concept_dpa, concept_scc_transfer, concept_uk_idta, concept_uae_pdpl, concept_saudi_pdpl, concept_dpo [EXTRACTED 1.00]
- **v3 slower-scroll-with-stop-points mechanism** — concept_smoothscroll_component, concept_hold_component, concept_scrollexpandmedia, concept_nav_component [EXTRACTED 1.00]
- **Scroll-Triggered Hero Reveal Pattern** — previews_01_hero_start_headline, previews_01_hero_start_dashboard_preview, previews_01_hero_start_scroll_prompt, previews_01_hero_start_skip_intro_button [INFERRED 0.80]
- **** — previews_02_hero_mid_stat_cards, previews_02_hero_mid_revenue_chart, previews_02_hero_mid_leads_by_source, previews_02_hero_mid_connected_integrations [INFERRED 0.75]
- **** — previews_02_hero_mid_dashboard_mockup, previews_02_hero_mid_sidebar_nav, previews_02_hero_mid_skip_intro_button [AMBIGUOUS 0.30]
- **Bar chart card + missed-call toast jointly demonstrate the 'see it, fix it' BI+automation product concept named in the headline/eyebrow** — previews_04_see_it_hover_headline, previews_04_see_it_hover_dashboard_hover_card, previews_04_see_it_hover_missed_call_toast, previews_04_see_it_hover_eyebrow_label [INFERRED 0.75]
- **Shared concept: end-to-end automated after-hours call handling workflow** — previews_05_fix_it_voice_ai_answers, previews_05_fix_it_job_booked, previews_05_fix_it_confirmed_whatsapp [EXTRACTED 1.00]
- **Lead-response automation trio: cards 01-03 all address speed/coverage of responding to inbound or dormant leads** — previews_07_services_hover_answer_every_call, previews_07_services_hover_reply_in_seconds, previews_07_services_hover_wake_up_old_leads [INFERRED 0.75]
- **Four-step onboarding flow (connect tools -> build dashboard -> phone app -> automate leaks) forming Vartha's core product narrative** — previews_09_steps_hover_step_card_01, previews_09_steps_hover_step_card_02_active, previews_09_steps_hover_step_card_03, previews_09_steps_hover_step_card_04 [INFERRED 0.85]
- **** — previews_16_mobile_see_it_headline, previews_16_mobile_see_it_dashboard_automation_cards, previews_16_mobile_see_it_subheadline, previews_16_mobile_see_it_cta_buttons [INFERRED 0.75]
- **Tree-growth metaphor unifying illustration, eyebrow copy, and headline around a lead-generation/branching-followup concept** — previews_18_grow_tree_illustration, previews_18_grow_eyebrow_text, previews_18_grow_headline [INFERRED 0.85]
- **** — public_media_vartha_demo_automation_poster_after_hours_calls_automation, public_media_vartha_demo_automation_poster_voice_ai, public_media_vartha_demo_automation_poster_whatsapp_confirmation [EXTRACTED 1.00]
- **** — reference_site_public_media_vartha_demo_automation_poster_after_hours_calls_automation, reference_site_public_media_vartha_demo_automation_poster_voice_ai, reference_site_public_media_vartha_demo_automation_poster_whatsapp_confirmation, reference_site_public_media_vartha_demo_automation_poster_automations_dashboard [INFERRED 0.85]

## Communities (78 total, 46 thin omitted)

### Community 0 - "Project Docs & Demo Tooling"
Cohesion: 0.07
Nodes (63): Claude Code Revision Prompt v2, base.css shared demo look, common.js shared timing helpers, Demo Videos: How They're Made, render.mjs (renders demos to ./out), Vartha Website Brief v2, Claude Design Prompt v2, Archivo (body/UI font) (+55 more)

### Community 1 - "Main Site Page Components"
Cohesion: 0.07
Nodes (30): Faq(), Footer(), FOOTER_LINKS, Grow(), ICONS, Services(), Steps(), Heading() (+22 more)

### Community 2 - "Reference Site Page Components"
Cohesion: 0.09
Nodes (27): Faq(), Footer(), Grow(), ICONS, Services(), Steps(), go(), Mark() (+19 more)

### Community 3 - "Design Prompts & Brand Tokens"
Cohesion: 0.08
Nodes (34): Claude Design Prompt: Vartha Website, Vartha Brand Tokens (colours, type), The Harvesters (Bruegel, 1565), /demo Live Dashboard Demo Page, Demo Teaser Section, Vartha Website Brief, FAQ Section, Footer Section (+26 more)

### Community 4 - "Reference Site Dependencies"
Cohesion: 0.06
Nodes (34): dependencies, lucide-react, next, react, react-dom, devDependencies, eslint, eslint-config-next (+26 more)

### Community 5 - "TypeScript Compiler Options"
Cohesion: 0.07
Nodes (29): reference-site, compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+21 more)

### Community 6 - "Reference Site TypeScript Config"
Cohesion: 0.07
Nodes (28): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+20 more)

### Community 7 - "Main Site Dependencies"
Cohesion: 0.08
Nodes (23): clsx, lenis, dependencies, clsx, lenis, lucide-react, next, react (+15 more)

### Community 8 - "Build & Lint Tooling"
Cohesion: 0.10
Nodes (21): @netlify/plugin-nextjs, devDependencies, eslint, eslint-config-next, @netlify/plugin-nextjs, playwright, tailwindcss, @tailwindcss/postcss (+13 more)

### Community 9 - "shadcn Component Config"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 10 - "Privacy Page & Legal Content"
Cohesion: 0.20
Nodes (13): Blocks(), metadata, PrivacyPage(), renderText(), collectText(), EFFECTIVE_DATE, LEGAL_PLACEHOLDERS, LegalBlock (+5 more)

### Community 11 - "Demo Video Source Tooling"
Cohesion: 0.15
Nodes (12): dependencies, @fontsource/archivo, @fontsource-variable/bricolage-grotesque, playwright, playwright, name, private, scripts (+4 more)

### Community 12 - "Privacy Compliance Requirements"
Cohesion: 0.17
Nodes (12): CookieSettings component, Data processing agreement (DPA) template, Data Protection Officer (DPO) requirement, EU Article 27 representative requirement, lib/legal.ts (/privacy page data), Saudi PDPL registration/filing question, EU Standard Contractual Clauses / transfer impact assessment, UAE PDPL registration/filing question (+4 more)

### Community 13 - "Hero Dashboard Preview (Mid-Scroll)"
Cohesion: 0.24
Nodes (12): Hero Mid Preview - Vartha Dashboard Screenshot, Alerts panel (empty state), Connected integrations list: Stripe, QuickBooks, HubSpot, Google Sheet (all synced), Browser-chrome dashboard mockup (your-business.dashboard, mid-scroll hero state), Leads by source panel: Google, Phone, Website, Referrals, Social, Live activity panel (empty state), Marketing site navbar (Demos, Services, How it works, FAQ, Book a call), Revenue last 12 months bar/line chart (This year vs Last year) (+4 more)

### Community 14 - "See It Fix It Hero Section"
Cohesion: 0.21
Nodes (12): Preview: 'See It, Fix It' Hero (Hover State), 'Book a call' CTA button (header), 'Book a call' filled button (hero), Hover-triggered dashboard card overlapping headline (bar chart '412 Leads by source'), 'Demos' outline button (hero), Eyebrow label: 'Business Intelligence + Automation', Dark grid-line background pattern with gold accent column, Large hero headline 'SEE IT. FIX IT.' (+4 more)

### Community 15 - "Services Section (Hover State)"
Cohesion: 0.22
Nodes (11): Services section screenshot (hover state) - Vartha marketing site, Service card 01: "Answer every call" - Voice AI picks up after hours/weekends and books the job (hovered/active card, highlighted with orange border and sparkline chart), "Book a call" primary CTA button (top-right), Service card 04: "Collect reviews" - sends review request at the right moment after a finished job, Service card 05: "Fill the pipeline" - Meta and Google ads measured on the same dashboard, Section headline: "The dashboard finds the leak. We fix it." (serif display + italic accent, AUTOMATION eyebrow), Top nav links: Demos, Services, How it works, FAQ, 6th grid slot: "Not sure which one you need?" prompt with arrow icon, guiding undecided visitors (+3 more)

### Community 16 - "Logo & Footer Components"
Cohesion: 0.31
Nodes (6): Logo(), Mark(), MarkProps, Wordmark(), LINKS, cn()

### Community 17 - "Hero Landing Screen (Start State)"
Cohesion: 0.29
Nodes (10): "Book a call" CTA Button, Blurred Dashboard Mockup Behind Headline, Decorative Node/Line Graph Background Art, Headline: "Know your numbers before your bank does.", Vartha Hero Landing Screen, Nav Links (Demos, Services, How it works, FAQ), Top Navigation Bar, "Live from your tools / Scroll to open the dashboard" Prompt (+2 more)

### Community 18 - "Fix It Automation Demo Section"
Cohesion: 0.28
Nodes (9): Fix It Automation Demo Screenshot (Vartha marketing site, Demo 2: Automation), Dashboard mock: 'your-business.dashboard/automations' page showing After-hours calls automation with live run trace and phone preview of 'Voice AI on the line', Workflow step: Confirmed on WhatsApp, 'Set this up for me' CTA button, Dashboard sidebar nav: Overview, Revenue, Leads, Automations (active, badge '4'), Alerts, Headline copy: 'Then it fixes what it finds' with supporting text about missed call at 9:42pm auto-booked and confirmed, Workflow step: Job booked (Thursday, 10:00), Vartha brand header/nav (logo, Demos/Services/How it works/FAQ, Book a call CTA) (+1 more)

### Community 19 - "Reference Site Generative Tree"
Cohesion: 0.36
Nodes (7): buildFocusedDocument(), clamp(), GENERATIVE_TREE_DEFAULTS, GenerativeTree(), GenerativeTreeProps, safeColor(), generativeTreeSource

### Community 20 - "Services Catalog"
Cohesion: 0.25
Nodes (8): Meta and Google Ads (service), After the Dashboard Section, Fjord/Mountain Landscape (Gude or Bierstadt), Google Review Agent (service), Lead Reactivation (service), Speed to Lead / WhatsApp & DM AI / Website Widget (service), Voice AI (service), Alerts (with "what we'd do")

### Community 21 - "How It Works Steps Section"
Cohesion: 0.46
Nodes (8): How It Works - Steps Section (Hover State), Partial FAQ section preview 'Questions / Short answers.' below the steps grid, 'How It Works' section with headline 'Set up once. Check it with your coffee.', Site navbar with Vartha logo and Demos/Services/How it works/FAQ links plus 'Book a call' CTA, Step 01 card 'We connect your tools' (Stripe, QuickBooks, HubSpot feed one private Google Sheet), Step 02 card 'We build your dashboard' shown in active/hover state with orange border and highlighted number, Step 03 card 'It lives on your phone' (saved to home screen, opens like an app next to WhatsApp), Step 04 card 'We automate the leaks' (dashboard shows money slipping, switch on the fix and keep it running)

### Community 22 - "Grow Hero Section (Tree)"
Cohesion: 0.39
Nodes (8): Vartha brand identity (name + square window-pane logo mark), Primary CTA button: "Book a 20-minute call", Subtext: "Vartha comes from vārttā, the old Sanskrit word for economics.", Eyebrow label: "EVERY LEAD, EVERY BRANCH, FOLLOWED UP", Headline: "Grow what you can see.", Top navigation bar: Vartha logo, Demos, Services, How it works, FAQ, Book a call button, Vartha landing page - "Grow" hero section screenshot, Animated/illustrated bare tree with sparse dot-field background, branches rooted at a single trunk widening upward

### Community 23 - "Root Layout & Cookie Settings"
Cohesion: 0.33
Nodes (4): archivo, bricolage, metadata, CookieSettings()

### Community 24 - "After-Hours Automation Demo"
Cohesion: 0.33
Nodes (7): Vartha demo automation video poster (After-hours calls dashboard), After-hours calls automation (Voice AI answers missed calls), Automations sidebar (Speed to lead, Review requests, Old lead wake-up, After-hours calls), Automation run stats (31/31 calls answered, 4s avg time to answer, +19 jobs booked), Vartha business dashboard UI (dark theme, sidebar nav: Overview, Revenue, Leads, Automations, Alerts), Voice AI (answers calls, understands request, books slot), WhatsApp booking confirmation message (phone mockup)

### Community 25 - "Brand Etymology & Tree Concept"
Cohesion: 0.33
Nodes (7): "11 industries" Label, Kautilya's Arthashastra Reference Copy, "Book a 20-minute call" CTA Button, Dark Starfield Background Pattern, Generative Tree Hero Screenshot, "Grow what you can see." Tagline, Vārttā Brand Name

### Community 26 - "Mobile See It Fix It Preview"
Cohesion: 0.60
Nodes (6): Mobile 'See It. Fix It.' Preview Screenshot, DEMOS / BOOK A CALL Pill CTA Buttons, Dashboard/Automation Card Stack (missed call alert, Voice AI answers, job booked, confirmed), "SEE IT. FIX IT." Business Intelligence + Automation Headline, "Dashboards that show where money slips. Automations that stop it." Subheadline, Vartha Mobile Header (logo, Book a call button, menu)

### Community 27 - "Reference Site Root Layout"
Cohesion: 0.40
Nodes (3): archivo, metadata, newsreader

### Community 28 - "Reference Site Automation Poster"
Cohesion: 0.50
Nodes (5): Vartha demo automation poster (video poster frame), "After-hours calls" automation workflow (missed call -> AI answers -> books slot -> confirms), Vartha Automations dashboard UI (screenshot depicted in poster), Voice AI call answering step, WhatsApp booking confirmation message (phone mockup)

### Community 29 - "Hero Start State & Integrations"
Cohesion: 0.60
Nodes (5): Collapsed Dashboard Preview Card, Hero Headline: Know your numbers before your bank does, Hero Start State, Integration Row: Stripe, QuickBooks, HubSpot, Scroll Cue and Skip Intro Control

### Community 30 - "App Icon Color Tokens"
Cohesion: 0.50
Nodes (4): Vartha App Icon Mark, App Icon Cream Stroke Color (#F3F1EC), App Icon Dark Background Color (#1A1917), App Icon Gold Accent Color (#E1AD66)

## Ambiguous Edges - Review These
- `demo-data.json (DemoData sample dataset)` → `Build and Integration Guide`  [AMBIGUOUS]
  04-build-and-integration.md · relation: references

## Knowledge Gaps
- **249 isolated node(s):** `archivo`, `bricolage`, `metadata`, `metadata`, `$schema` (+244 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `demo-data.json (DemoData sample dataset)` and `Build and Integration Guide`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **Why does `Claude Design Prompt: Vartha Website` connect `Design Prompts & Brand Tokens` to `Services Catalog`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `GenerativeTree()` connect `Design Prompts & Brand Tokens` to `Main Site Page Components`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Why does `BOOKING_URL` connect `Main Site Page Components` to `Logo & Footer Components`, `Privacy Page & Legal Content`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Claude Code Revision Prompt v2` (e.g. with `Vartha Website Brief v2` and `fjord-mountains painting (removed art asset)`) actually correct?**
  _`Claude Code Revision Prompt v2` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 11 inferred relationships involving `Claude Design Prompt: Vartha Website` (e.g. with `After the Dashboard Section` and `Demo Teaser Section`) actually correct?**
  _`Claude Design Prompt: Vartha Website` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `archivo`, `bricolage`, `metadata` to the rest of the system?**
  _249 weakly-connected nodes found - possible documentation gaps or missing edges._