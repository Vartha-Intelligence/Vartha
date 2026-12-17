import { ArrowRight } from "lucide-react";
import { BOOKING_URL, FOOTER_LINKS } from "@content";
import { InteractiveMark } from "../brand/interactive-mark";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-parchment text-ink">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4 md:gap-6">
              <InteractiveMark />
              <p className="wordmark text-[2.5rem] md:text-8xl">VARTHA</p>
            </div>
            <p className="mt-6 max-w-md text-ink/70">Business intelligence and automation, done for you.</p>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-parchment hover:bg-black">
            Book a call <ArrowRight size={18} />
          </a>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-1 border-t border-ink/15 pt-4 text-sm text-ink/70">
          {FOOTER_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="link-draw flex min-h-11 items-center hover:!text-ink">
              {l.label}
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/50">© 2026 Vartha</p>
      </div>
    </footer>
  );
}
