import { STEPS } from "@content";
import { Reveal } from "../widgets/reveal";
import { Heading } from "./heading";

export function Steps() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-16 md:py-28">
      <Heading eyebrow="How it works" title="Set up once. Check it with your coffee." />
      <div className="grid grid-cols-2 border-l border-t border-white/10 md:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 80} className="line-hover group border-b border-r border-white/10 p-4 md:p-7">
            <span className="font-display text-4xl text-ash/40 transition-colors duration-300 group-hover:text-brass md:text-5xl">{s.n}</span>
            <h3 className="mt-4 font-medium md:mt-8">{s.title}</h3>
            <p className="mt-2 text-ash">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
