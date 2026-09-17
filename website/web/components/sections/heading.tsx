import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

/** Shared section header: eyebrow + display title + optional sub-copy. */
export function Heading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-ash">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight md:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-ash">{sub}</p>}
    </Reveal>
  );
}
