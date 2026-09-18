import { ArrowRight } from "lucide-react";

import { Mark } from "@/components/brand/mark";
import { BOOKING_URL } from "@/lib/content";

const LINKS = [
  { label: "Demos", href: "#see-it" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-parchment text-ink">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-7xl tracking-tight md:text-9xl">VARTHA</p>
            <p className="mt-4 max-w-md text-ink/70">Business intelligence and automation, done for you.</p>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-parchment hover:bg-black">
            Book a call <ArrowRight size={18} />
          </a>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-ink/15 pt-8 text-sm text-ink/70">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="link-draw on-light">
              {l.label}
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/50">© 2026 Vartha</p>
      </div>
      <Mark
        className="pointer-events-none absolute -bottom-10 -right-10 size-32 opacity-90 sm:-bottom-16 sm:-right-16 sm:size-48 md:-bottom-40 md:-right-40 md:size-[380px]"
        lineColor="#201F1D"
        squareColor="#B68235"
      />
    </footer>
  );
}
