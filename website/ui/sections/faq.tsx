import { Plus } from "lucide-react";
import { FAQ, FAQ_INTRO } from "@content";
import { Heading } from "./heading";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-16 md:py-28">
      <Heading eyebrow={FAQ_INTRO.eyebrow} title={FAQ_INTRO.title} />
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
