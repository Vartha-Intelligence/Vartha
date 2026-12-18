"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BOOKING_URL, NAV, NAV_CTA } from "@content";
import { goToSection } from "@core";
import { Mark } from "../brand/mark";

function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#") || href.length < 2) return;
  e.preventDefault();
  goToSection(href);
}

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night md:bg-night/60 md:backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex min-h-11 items-center gap-3" aria-label={NAV_CTA.homeLabel}>
          <Mark className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" />
          <span className="wordmark text-sm !tracking-[0.18em] sm:!tracking-[0.3em]">VARTHA</span>
        </a>
        <nav aria-label="Main" className="hidden gap-8 text-sm text-ash md:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="link-draw flex min-h-11 items-center">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-10 !px-4 text-sm sm:!px-5">
            <span>{NAV_CTA.short}<span className="hidden sm:inline">&nbsp;{NAV_CTA.long}</span></span> <ArrowRight size={16} />
          </a>
          <button
            className="flex h-11 w-11 items-center justify-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={NAV_CTA.menuLabel}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col border-t border-white/5 px-6 py-2 md:hidden">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { setOpen(false); go(e, l.href); }}
              className="flex min-h-11 items-center text-ash"
            >
              {l.label}
            </a>
          ))}
          <a href="/privacy" onClick={() => setOpen(false)} className="flex min-h-11 items-center text-ash">
            Privacy
          </a>
        </nav>
      )}
    </header>
  );
}
