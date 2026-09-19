# Build and integration guide (for Claude Code)

How to put the two 21st.dev components into the Vartha codebase. Tested on 17 Sep 2026 with Next.js 16.3, React 19.2, Tailwind 4, TypeScript 5 and framer-motion: `tsc` clean, `next build` passes, both components render in Chromium at 1440px and 390px.

## 1. Does the codebase support shadcn, Tailwind and TypeScript?

Check the project root:

| Needs | Look for |
|---|---|
| shadcn structure | `components.json`, `lib/utils.ts`, `components/ui/` |
| Tailwind | `tailwindcss` in package.json, `@import "tailwindcss"` in `app/globals.css` |
| TypeScript | `tsconfig.json` with `"paths": { "@/*": ["./*"] }` |

If starting fresh (or the Claude Design handoff didn't include a project):

```bash
npx create-next-app@latest vartha-site --typescript --tailwind --eslint --app --import-alias "@/*"
cd vartha-site
npx shadcn@latest init
```

If the project exists but lacks pieces:

```bash
# TypeScript
npm i -D typescript @types/react @types/node   # then rename files to .tsx; Next creates tsconfig on next run
# Tailwind v4
npm i -D tailwindcss @tailwindcss/postcss       # postcss.config.mjs: { plugins: { "@tailwindcss/postcss": {} } }
# shadcn
npx shadcn@latest init
```

## 2. Default paths

- Components: `components/ui/` (shadcn default, `aliases.ui` in `components.json`)
- Styles: `app/globals.css`
- Page sections: `components/sections/` (hero, how-it-works, services, footer)
- Dashboard: `components/dashboard/` (`DashboardPreview`, charts)
- Data: `data/demo-data.json`

**Why `components/ui` matters.** Both components import from `@/components/ui/...`, and `generative-tree.tsx` imports its source file from `@/components/ui/generative-tree-utils/`. If they live anywhere else, imports break. It's also where `npx shadcn add` puts every primitive, so keeping third-party UI there keeps it separate from your own page sections and easy to update. If `components.json` points `ui` somewhere else, either change it to `@/components/ui` or update the import paths in both files.

## 3. Copy the files

From this kit:

```
components/ui/scroll-expansion-hero.tsx
components/ui/generative-tree.tsx
components/ui/generative-tree-utils/generative-tree-source.ts
```

Use these versions, not the raw 21st.dev snippets. What was wrong with the originals:

**generative-tree.tsx**
1. Imported `generative-tree-source` but the file was never provided. The kit includes a rewrite that matches every string the component patches (verified: each anchor appears exactly once and all patches apply).
2. Two string literals spanned multiple lines inside double quotes. That is a syntax error. Fixed with `\n`.
3. The wrapper `div` had no size or `position: relative`, so the absolutely positioned iframe escaped to the page. Fixed.
4. Missing `"use client"` (needed in the App Router). Added.
5. Background was hardcoded to `#0a0a0a`. Now a `background` prop, default Vartha Night `#1A1917`. Tree colours are brass and cream.

**scroll-expansion-hero.tsx** (all changes are backwards compatible with the 21st.dev demo)
1. New `media` prop: render any React node in the expanding card (the live dashboard).
2. New `titleLead` / `titleTail` props so the headline can hold an italic brass word.
3. `textClassName` prop instead of hardcoded `text-blue-200`.
4. Keyboard support (arrows, Page Up/Down, Space). The original trapped keyboard users.
5. `prefers-reduced-motion` starts expanded.
6. `skipLabel` button.
7. Listens for `scrollexpand:expand` (so nav anchors work) and `resetSection` (the demo fired it, nothing listened).
8. Two stacked `h2`s became one `h1` with two animated spans.

## 4. Install dependencies

```bash
npm i framer-motion lucide-react
npx shadcn@latest add button select tabs accordion badge chart
```

`next` is already there. `chart` pulls in Recharts for the dashboard.

## 5. Fonts and tokens

`app/layout.tsx`:

```tsx
import { Archivo, Newsreader } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${newsreader.variable}`}>
      <body className="bg-night font-sans text-cream antialiased">{children}</body>
    </html>
  );
}
```

`app/globals.css`: paste `brand/tokens.css` after `@import "tailwindcss";`, and point the font tokens at the variables:

```css
@theme {
  --font-display: var(--font-newsreader), Georgia, serif;
  --font-sans: var(--font-archivo), ui-sans-serif, system-ui, sans-serif;
}
```

This gives you classes like `bg-night`, `text-cream`, `text-brass`, `font-display`.

## 6. Images

Self-host the paintings in `public/art/` (list in `02-website-brief.md`). No config needed.

If you use Unsplash instead, allow it in `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
```

Favicon and app icon: export `brand/vartha-app-icon.svg` to `app/icon.svg` and a 180px PNG to `app/apple-icon.png`.

## 7. Usage

### Hero (home page, first section only)

```tsx
"use client";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";

export function Hero() {
  return (
    <ScrollExpandMedia
      media={<DashboardPreview industry="hvac" compact />}
      bgImageSrc="/art/bruegel-harvesters.webp"
      titleLead="Know your numbers"
      titleTail={<><em className="font-display italic text-brass">before</em> your bank does.</>}
      date="Live from your tools"
      scrollToExpand="Scroll to open the dashboard"
      skipLabel="Skip intro"
      textClassName="font-display text-cream"
    >
      {/* sub-copy, CTAs, integrations row */}
    </ScrollExpandMedia>
  );
}
```

Nav links:

```tsx
function goTo(id: string) {
  window.dispatchEvent(new Event("scrollexpand:expand"));
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
}
```

### Tree (the name + final CTA section)

```tsx
import { GenerativeTree } from "@/components/ui/generative-tree";

export function GrowSection() {
  return (
    <section id="the-name" className="relative h-[90vh] min-h-[560px] overflow-hidden">
      <div className="absolute inset-0">
        <GenerativeTree size={1.1} particleAmount={0.8} opacity={0.6} />
      </div>
      {/* scrim so text stays readable over the branches */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_50%,rgba(26,25,23,0.85),transparent)]" />
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-ash">Vārttā</p>
        {/* note, heading, then a button with pointer-events-auto */}
      </div>
    </section>
  );
}
```

## 8. Props and state, quickly

**ScrollExpandMedia**: `bgImageSrc` (required), `media` or `mediaSrc` + `mediaType`, `posterSrc`, `title` or `titleLead`/`titleTail`, `date`, `scrollToExpand`, `skipLabel`, `textBlend`, `textClassName`, `children`. Internal state: progress 0 to 1, expanded flag, content visibility, mobile flag. No context providers.

**GenerativeTree**: `speed` (0 to 3, 0 pauses), `size` (0.65 to 1.5), `particleAmount` (0 to 2), `opacity`, `hue`, `saturation`, `brightness`, `background`, `className`, `style`. Pauses itself when off-screen or when the tab is hidden. No providers.

## 9. Gotchas

- `ScrollExpandMedia` listens on `window` and blocks page scroll until expanded. Use it once, as the first section of the home page only. Never on `/demo`.
- It's a client component. Keep page files as server components and import it inside a client section.
- The tree runs inside a sandboxed iframe. It catches clicks (they shake the tree), so put foreground content above it with `relative z-10` and `pointer-events-none` on the wrapper, re-enabling on buttons.
- For reduced motion, pass `speed={0.4}` to the tree. `speed={0}` pauses before the tree grows and shows an empty canvas.
- Don't edit the marked lines in `generative-tree-source.ts`. The component finds them by exact text.
- `next/image` `priority` still works in Next 16 but may log a deprecation hint. Swap to `preload` if it does.

## 10. Answers to the 21st.dev checklist

- **Data/props:** static copy and `demo-data.json`. No API calls on the marketing site.
- **State management:** local component state only. The demo's selected industry lives in the URL (`?industry=`).
- **Assets:** paintings in `public/art/`, logo files in `brand/`, lucide icons.
- **Responsive:** both components handle mobile; the tree sizes itself to the viewport width.
- **Where they go:** hero = home section 1, tree = home section 7 (the name + final CTA).
