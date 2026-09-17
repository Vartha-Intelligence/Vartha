import { Plus } from "lucide-react";

import { Heading } from "@/components/sections/heading";
import { FAQ } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20 md:py-24">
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
