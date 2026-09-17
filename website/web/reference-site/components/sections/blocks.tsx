import { ArrowRight, ArrowUpRight, Phone, Plus, RefreshCw, Star, Target, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { GenerativeTree } from "@/components/ui/generative-tree";
import { Mark } from "@/components/sections/nav";
import { BOOKING_URL, FAQ, SERVICES, STEPS } from "@/lib/content";

const ICONS = { phone: Phone, zap: Zap, refresh: RefreshCw, star: Star, target: Target };

function Heading({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-ash">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight md:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-ash">{sub}</p>}
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <Heading
        eyebrow="Automation"
        title={<>The dashboard finds the leak. <em className="text-brass">We fix it.</em></>}
        sub="Monthly plans, no long contracts. Each one shows its results on your dashboard."
      />
      <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal key={s.title} delay={i * 60} className="line-hover group border-b border-r border-white/10 p-8 transition-colors hover:bg-white/[0.02]">
              <div className="flex items-start justify-between">
                <Icon size={22} className="nudge text-ash" />
                <span className="text-xs text-ash/60">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 text-ash">{s.body}</p>
              <svg viewBox="0 0 160 30" className="mt-6 h-6 w-40" aria-hidden>
                <polyline className="spark" points="0,26 25,22 50,24 75,14 100,16 125,8 160,4" fill="none" stroke="#E1AD66" strokeWidth="1.5" />
              </svg>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ash/70">When: {s.when}</p>
            </Reveal>
          );
        })}
        <Reveal delay={300} className="line-hover border-b border-r border-white/10 p-8">
          <a href={BOOKING_URL} className="flex h-full flex-col justify-between">
            <ArrowUpRight size={28} className="nudge text-brass" />
            <span className="mt-10 font-display text-3xl">Not sure which one you need?</span>
            <span className="mt-2 text-ash">The dashboard will tell us. Book a call.</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-28">
      <Heading eyebrow="How it works" title="Set up once. Check it with your coffee." />
      <div className="grid border-l border-t border-white/10 md:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 80} className="line-hover group border-b border-r border-white/10 p-7">
            <span className="font-display text-5xl text-ash/40 transition-colors duration-300 group-hover:text-brass">{s.n}</span>
            <h3 className="mt-8 font-medium">{s.title}</h3>
            <p className="mt-2 text-sm text-ash">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-28">
      <Heading eyebrow="Questions" title="Short answers." />
      <div className="border-t border-white/10">
        {FAQ.map((f) => (
          <details key={f.q} className="line-hover group border-b border-white/10 px-2">
            <summary className="flex cursor-pointer list-none items-center justify-between py-6 text-lg">
              {f.q}
              <Plus size={18} className="faq-plus text-brass transition-transform duration-300" />
            </summary>
            <p className="pb-6 text-ash">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Grow() {
  return (
    <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
      <div className="absolute inset-0">
        <GenerativeTree size={1.1} particleAmount={0.8} opacity={0.55} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_50%,rgba(26,25,23,0.92),transparent)]" />
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-ash">Every lead, every branch, followed up</p>
        <h2 className="mt-6 font-display text-5xl md:text-7xl">Grow what you can see.</h2>
        <p className="mt-5 max-w-lg font-display text-lg italic text-ash">
          Vartha comes from vārttā, the old Sanskrit word for economics.
        </p>
        <a href={BOOKING_URL} className="btn btn-primary pointer-events-auto mt-10">
          Book a 20-minute call <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-parchment text-ink">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-7xl tracking-tight md:text-9xl">VARTHA</p>
            <p className="mt-4 max-w-md text-ink/70">Business intelligence and automation, done for you.</p>
          </div>
          <a href={BOOKING_URL} className="btn bg-ink text-parchment hover:bg-black">
            Book a call <ArrowRight size={18} />
          </a>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-ink/15 pt-8 text-sm text-ink/70">
          {["Demos", "Services", "How it works", "FAQ", "Privacy"].map((l) => (
            <a key={l} href={`#${l === "Demos" ? "see-it" : l === "How it works" ? "how" : l.toLowerCase()}`} className="link-draw hover:!text-ink">
              {l}
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/50">© 2026 Vartha</p>
      </div>
      <Mark dark className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 opacity-90" />
    </footer>
  );
}
