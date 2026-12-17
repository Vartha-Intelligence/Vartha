import { ArrowRight } from "lucide-react";
import { BOOKING_URL, GROW } from "@content";
import { GenerativeTree } from "../widgets/generative-tree";

export function Grow() {
  return (
    <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
      <div className="tree-anim absolute inset-0 select-none">
        <GenerativeTree size={1.1} particleAmount={0.8} opacity={0.55} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_50%,rgba(26,25,23,0.92),transparent)]" />
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-ash">{GROW.eyebrow}</p>
        <h2 className="mt-6 font-display text-5xl md:text-7xl">{GROW.title}</h2>
        <p className="mt-5 max-w-lg text-ash">{GROW.body}</p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary pointer-events-auto mt-10"> {GROW.cta} <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
