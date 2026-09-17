"use client";

// Bordered split layout, adapted from the "FutureGuard" reference:
// text + tall media cell on top, one wide media row below, hairline dividers between.
// Dividers draw in when scrolled into view; media zooms slightly on hover.

import { useRef, type ReactNode } from "react";
import { useInView } from "@/lib/use-in-view";

type SplitGridSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  side: ReactNode; // tall cell on the right (portrait image works best)
  wide?: ReactNode; // full-width row below (the demo video)
  wideCaption?: ReactNode;
};

export function SplitGridSection({
  id,
  eyebrow,
  heading,
  sub,
  actions,
  side,
  wide,
  wideCaption,
}: SplitGridSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, threshold: 0.1 });

  return (
    <section ref={ref} id={id} data-inview={inView} className="split-grid relative">
      <span className="rule rule-x top-0" />
      <div className="flex flex-col md:h-[480px] md:flex-row">
        <div data-reveal data-inview={inView} className="flex flex-col justify-center px-6 py-16 md:w-[62.7%] md:px-16 md:py-0">
          {eyebrow && <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-ash">{eyebrow}</p>}
          <h2 className="max-w-[16ch] font-display text-5xl leading-[1.02] tracking-tight text-cream md:text-7xl">{heading}</h2>
          {sub && <p className="mt-6 max-w-[52ch] text-lg text-ash">{sub}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <span className="rule rule-y hidden md:block" />
        <div className="media-cell relative h-[420px] overflow-hidden md:h-full md:w-[37.3%]">{side}</div>
      </div>
      {wide && (
        <>
          <span className="rule rule-x" />
          <div className="media-cell relative aspect-video w-full overflow-hidden">{wide}</div>
          {wideCaption && (
            <div className="flex items-center justify-between px-6 py-4 text-sm text-ash md:px-16">{wideCaption}</div>
          )}
        </>
      )}
      <span className="rule rule-x" />
    </section>
  );
}

export default SplitGridSection;
