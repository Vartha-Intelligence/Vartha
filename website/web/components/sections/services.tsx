"use client";

import { ArrowUpRight, Phone, RefreshCw, Star, Target, Zap, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { Heading } from "@/components/sections/heading";
import { BOOKING_URL, SERVICES } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = { phone: Phone, zap: Zap, refresh: RefreshCw, star: Star, target: Target };

/** Sets --px/--py to the pointer position so .spotlight can track it in CSS. */
function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
}

/** Default layout: bordered uniform grid, one cell per service. */
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <Heading
        eyebrow="Automation"
        title={
          <>
            The dashboard finds the leak. <span className="accent">We fix it.</span>
          </>
        }
        sub="Monthly plans, no long contracts. Each one shows its results on your dashboard."
      />
      <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal
              key={s.title}
              delay={i * 60}
              className="line-hover spotlight group border-b border-r border-white/10 p-8"
              onPointerMove={spot}
            >
              <div className="flex items-start justify-between">
                <Icon size={22} className="nudge text-ash" />
                <span className="text-xs text-ash/60">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 text-ash">{s.body}</p>
              <svg viewBox="0 0 160 30" className="mt-6 h-6 w-40" aria-hidden>
                <polyline
                  className="spark"
                  points="0,26 25,22 50,24 75,14 100,16 125,8 160,4"
                  fill="none"
                  stroke="#E1AD66"
                  strokeWidth="1.5"
                />
              </svg>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ash/70">When: {s.when}</p>
            </Reveal>
          );
        })}
        <Reveal delay={300} className="line-hover spotlight border-b border-r border-white/10 p-8" onPointerMove={spot}>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-between">
            <ArrowUpRight size={28} className="nudge text-brass" />
            <span className="mt-10 font-display text-3xl">Not sure which one you need?</span>
            <span className="mt-2 text-ash">The dashboard will tell us. Book a call.</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Alternative layout: a single-column bordered row list instead of a grid.
 * Not wired into the page by default; swap `Services` for `ServicesRows` in
 * app/page.tsx to use it. Same data, same interactions, different rhythm:
 * each service reads left to right, with a brass edge that draws in on hover.
 */
export function ServicesRows() {
  return (
    <section id="services" className="mx-auto max-w-5xl px-6 py-20 md:py-24">
      <Heading
        eyebrow="Automation"
        title={
          <>
            The dashboard finds the leak. <span className="accent">We fix it.</span>
          </>
        }
        sub="Monthly plans, no long contracts. Each one shows its results on your dashboard."
      />
      <div className="border-t border-white/10">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal key={s.title} delay={i * 50} className="row-edge spotlight relative border-b border-white/10" onPointerMove={spot}>
              <div className="flex flex-col gap-4 py-7 pl-6 md:flex-row md:items-center md:gap-8 md:py-8">
                <span className="font-display text-2xl text-ash/40">0{i + 1}</span>
                <Icon size={20} className="nudge shrink-0 text-ash" />
                <div className="flex-1">
                  <h3 className="text-lg font-medium">{s.title}</h3>
                  <p className="mt-1 max-w-xl text-sm text-ash">{s.body}</p>
                </div>
                <p className="shrink-0 text-xs uppercase tracking-[0.2em] text-ash/70 md:text-right">
                  When: {s.when}
                </p>
                <ArrowUpRight size={18} className="nudge shrink-0 text-brass" />
              </div>
            </Reveal>
          );
        })}
        <Reveal delay={280} className="row-edge relative border-b border-white/10">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-8 pl-6">
            <span className="font-display text-2xl">Not sure which one you need?</span>
            <span className="hidden text-ash md:inline">The dashboard will tell us.</span>
            <span className="btn btn-ghost h-10 shrink-0 text-sm">
              Book a call <ArrowUpRight size={16} />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
