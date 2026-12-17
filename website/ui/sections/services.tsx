import { ArrowUpRight, Phone, RefreshCw, Star, Target, Zap } from "lucide-react";
import { BOOKING_URL, SERVICES } from "@content";
import { Reveal } from "../widgets/reveal";
import { Heading } from "./heading";

const ICONS = { phone: Phone, zap: Zap, refresh: RefreshCw, star: Star, target: Target };

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-16 md:py-28">
      <Heading
        eyebrow="Automation"
        title={<>The dashboard finds the leak. <span className="accent">We fix it.</span></>}
        sub="Monthly plans, no long contracts. Each one shows its results on your dashboard."
      />
      <div className="grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal key={s.title} delay={i * 60} className="line-hover group border-b border-r border-white/10 p-4 transition-colors hover:bg-white/[0.02] md:p-8">
              <div className="flex items-start justify-between">
                <Icon size={22} className="nudge text-ash" />
                <span className="text-xs text-ash/60">0{i + 1}</span>
              </div>
              <h3 className="mt-4 text-xl font-medium md:mt-10">{s.title}</h3>
              <p className="mt-2 text-ash">{s.body}</p>
              <svg viewBox="0 0 160 30" className="mt-4 h-6 w-full max-w-40 md:mt-6" aria-hidden>
                <polyline className="spark" points="0,26 25,22 50,24 75,14 100,16 125,8 160,4" fill="none" stroke="#E1AD66" strokeWidth="1.5" />
              </svg>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ash/70">When: {s.when}</p>
            </Reveal>
          );
        })}
        <Reveal delay={300} className="line-hover border-b border-r border-white/10 p-4 md:p-8">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col justify-between">
            <ArrowUpRight size={28} className="nudge text-brass" />
            <span className="mt-4 font-display text-2xl md:mt-10 md:text-3xl">Not sure which one you need?</span>
            <span className="mt-2 text-ash">The dashboard will tell us. Book a call.</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
