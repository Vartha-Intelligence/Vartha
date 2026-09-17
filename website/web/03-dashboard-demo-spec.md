# Dashboard demo spec (`/demo`)

The demo is the product pitch. It should feel like the real thing a client saves to their phone: fast, calm, obvious. Sample data for all 11 industries is in `demo/demo-data.json`.

## Data file shape

```ts
type DemoData = {
  meta: { asOf: string; note: string; dataSourceLabel: string };
  services: { id: string; name: string; promise: string; trigger: string }[];
  industries: {
    slug: string;            // "hvac", "med-spa", ...
    label: string;           // "HVAC"
    business: string;        // "Northwind Heating & Air (sample)"
    city: string;            // "Columbus, OH"
    currency: "USD" | "EUR" | "GBP" | "AED";
    currencySymbol: string;
    connectedSources: ("Stripe" | "QuickBooks" | "HubSpot")[];
    kpis: { label: string; value: string; change: string; tone: "good" | "bad" | "neutral"; isHero?: boolean }[]; // 4, first is the hero
    revenueMonthly: { month: string; revenue: number; revenuePrevYear: number }[]; // Sep 2025 to Aug 2026
    revenueDaily90: { date: string; revenue: number }[];                            // 20 Jun to 17 Sep 2026
    leadsBySource: { source: string; leads: number }[];
    funnel: { stage: string; count: number }[];
    activity: { source: string; text: string; amount?: string; minutesAgo: number }[];
    alerts: { level: "good" | "warn" | "bad"; title: string; detail: string; fixedBy: string | null }[];
  }[];
};
```

Industries: real-estate, solar, pool-cleaning, hvac, painting, landscaping, chiropractic, med-spa, gym, trades, dental-clinic. Currencies are mixed on purpose (US, Europe, UK, Gulf) so visitors from each market see themselves. All businesses are fictional and labelled "(sample)".

## Layout (desktop, 1280px+)

```
┌────────────────────────────────────────────────────────────────────┐
│ ← Vartha     [Industry ▾]  [7D 30D 90D 12M]   [Desktop|Phone]  SAMPLE DATA │
├────────────────────────────────────────────────────────────────────┤
│ Northwind Heating & Air (sample) · Columbus, OH                     │
│ ● Synced from Google Sheet · just now     [Stripe] [QuickBooks] [HubSpot] │
├──────────────────────┬──────────────┬──────────────┬───────────────┤
│ HERO KPI (big)       │ KPI          │ KPI          │ KPI           │
├──────────────────────┴──────────────┴──────────────┼───────────────┤
│ Revenue chart (area/line)                           │ Alerts        │
│                                                     │ (with "what   │
│                                                     │  we'd do")    │
├──────────────────────────┬──────────────────────────┼───────────────┤
│ Leads by source (bars)   │ Funnel                   │ Activity feed │
├──────────────────────────┴──────────────────────────┴───────────────┤
│ Add to Home Screen card            │  Want this with your numbers? [Book a call →] │
└────────────────────────────────────────────────────────────────────┘
```

## Phone view (toggle, and the default below 768px)

A 390 x 844 phone frame centred on a painting background (like Zen's framed UI). Inside:

1. Header: app icon (`brand/vartha-app-icon.svg`), business name, sync dot.
2. Hero KPI tile with a sparkline of the last 30 days.
3. Alerts (top 2).
4. Three KPI tiles in a 2-column grid.
5. Activity feed.
6. Bottom tab bar: Home, Revenue, Leads, Alerts (lucide icons). Only Home needs to work.

After about 6 seconds, a toast slides down from the top of the phone: "New payment +$3,180, Stripe". It uses the first activity item with an amount. This sells "notifications" without explaining it.

## Components

**Controls row.** Industry select (shadcn Select, 11 options, reads/writes `?industry=` in the URL). Time range as a segmented control. View toggle Desktop / Phone. "Sample data" badge.

**Sync line.** Pulsing brass dot + "Synced from Google Sheet · just now". This is the core promise: fresh numbers on every load.

**KPI tiles.** Label (Ash, 13px), value (Cream, Archivo 600, tabular numbers), change line with a small lucide arrow and tone colour. Hero tile is twice as wide, value at 48px.

**Revenue chart.**
- 12M: two lines, this year (series 1, brass, 2px) and last year (Ash, 1.5px, dashed). Legend above the plot plus direct labels at the line ends.
- 7D / 30D / 90D: daily revenue from `revenueDaily90`, single brass area with a soft gradient fill. No legend (the title names it).
- One y-axis only. Recessive grid (Line colour). Crosshair + tooltip on hover showing date and formatted amount.
- "View as table" link under the chart toggles a plain table.

**Leads by source.** Horizontal bars, one hue (brass), sorted high to low, value label at the end of each bar, 4px rounded ends, 2px gap.

**Funnel.** Horizontal bars shrinking by stage with the conversion rate between stages ("65% →").

**Activity feed.** Source chip (text only: Stripe / QuickBooks / HubSpot), description, amount on the right (Cream for income, Ash for expenses), relative time ("12 min ago", "3 h ago").

**Alerts.** Icon + label, never colour alone:
- bad: lucide `AlertTriangle`, `#E5534B`
- warn: lucide `Bell`, `#E3B341`
- good: lucide `TrendingUp`, `#4CAF7A`

When `fixedBy` is set, add a quiet row under the detail: "What we'd do: **Voice AI** →" linking to `/#after-the-dashboard`. This is the bridge from dashboard to retainer, so keep it helpful, not salesy.

**Add to Home Screen card.** Two short columns with lucide icons:
- iPhone: Share → Add to Home Screen
- Android: ⋮ menu → Add to Home screen
Show the app icon at 60px next to a mock WhatsApp-style icon grid so the "lives next to WhatsApp" idea lands.

**Bottom CTA.** "Want this with your numbers?" + `Book a 20-minute call →`.

## Chart colours (validated)

Fixed order, never cycled. Checked for colour-blind separation and contrast on `#211F1C`:

| Slot | Hex |
|---|---|
| 1 | `#BA8530` brass |
| 2 | `#2E9E86` teal |
| 3 | `#6A8FE8` blue |
| 4 | `#D25F45` clay |

Most charts here need only slot 1. Status colours (good, warn, bad) are reserved for alerts and change indicators and always ship with an icon.

Text in charts uses Cream / Ash, never the series colour.

## Build notes

- Recharts through shadcn's chart component (`npx shadcn@latest add chart`).
- Tabular numbers: `font-variant-numeric: tabular-nums`.
- Format money with `Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 0 })`.
- The page must not use `ScrollExpandMedia` (it locks page scroll).
- Also export a small `<DashboardPreview industry="hvac" compact />` so the home hero and the demo teaser reuse the same component.
