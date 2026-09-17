"use client";

import { Reveal } from "@/components/ui/reveal";
import { Heading } from "@/components/sections/heading";
import { STEPS } from "@/lib/content";

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
}

export function Steps() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <Heading eyebrow="How it works" title="Set up once. Check it with your coffee." />
      <div className="grid border-l border-t border-white/10 md:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal
            key={s.n}
            delay={i * 80}
            className="line-hover spotlight group border-b border-r border-white/10 p-7"
            onPointerMove={spot}
          >
            <span className="font-display text-5xl text-ash/40 transition-colors duration-300 group-hover:text-brass">
              {s.n}
            </span>
            <h3 className="mt-8 font-medium">{s.title}</h3>
            <p className="mt-2 text-sm text-ash">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
