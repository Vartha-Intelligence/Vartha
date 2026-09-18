"use client";

// Bordered split layout, adapted from the "FutureGuard" reference:
// text + tall media cell on top, one wide media row below, hairline dividers between.
// Dividers draw in when scrolled into view; media zooms slightly on hover.

import { useRef, type ReactNode } from "react";
import { useInView } from "@/lib/use-in-view";
import { useCoarse } from "@/lib/use-coarse";

type SplitGridSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: ReactNode;
  sub?: ReactNode;
  actions?: ReactNode;
  side: ReactNode; // tall cell on the right (portrait image works best)
  wide?: ReactNode; // full-width row below (the demo video)
  wideCaption?: ReactNode;
  holdWide?: boolean; // pin the wide media on screen for a while (a scroll stop point)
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
  holdWide = false,
}: SplitGridSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, threshold: 0.1 });
  const coarse = useCoarse();
  const hold = holdWide && !coarse;

  return (
    <section ref={ref} id={id} data-inview={inView} className="split-grid relative">
      <span className="rule rule-x top-0" />
      <div className="flex flex-col md:h-[480px] md:flex-row">
        <div data-reveal data-inview={inView} className="flex flex-col justify-center px-6 py-10 md:w-[62.7%] md:px-16 md:py-0">
          {eyebrow && <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-ash">{eyebrow}</p>}
          <h2 className="max-w-[16ch] font-display text-5xl leading-[1.02] tracking-tight text-cream md:text-7xl">{heading}</h2>
          {sub && <p className="mt-6 max-w-[52ch] text-lg text-ash">{sub}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <span className="rule rule-y hidden md:block" />
        <div className="media-cell relative h-[260px] overflow-hidden md:h-full md:w-[37.3%]">{side}</div>
      </div>
      {wide && (
        <>
          <span className="rule rule-x" />
          <div className="relative" style={hold ? { height: "calc(100svh + 70vh)" } : undefined}>
            <div className={hold ? "sticky top-16" : ""}>
              <div className="media-cell relative aspect-video max-h-[calc(100svh-7.5rem)] w-full overflow-hidden">{wide}</div>
              {wideCaption && (
                <div className="flex h-14 items-center justify-between px-6 text-sm text-ash md:px-16">{wideCaption}</div>
              )}
            </div>
          </div>
        </>
      )}
      <span className="rule rule-x" />
    </section>
  );
}

export default SplitGridSection;
