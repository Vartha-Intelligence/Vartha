"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { Mark, Wordmark } from "@/components/brand/mark";
import { BOOKING_URL, NAV } from "@/lib/content";

// The hero holds scroll until it expands, so expand it before jumping to an anchor.
function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#") || href.length < 2) return;
  e.preventDefault();
  window.dispatchEvent(new Event("scrollexpand:expand"));
  requestAnimationFrame(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }));
}

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/60 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Vartha home"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(new Event("resetSection"));
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Mark className="size-6 transition-transform duration-500 group-hover:rotate-90" />
          <Wordmark className="text-cream" />
        </a>
        <nav className="hidden gap-8 text-sm text-ash md:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="link-draw">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={BOOKING_URL} className="btn btn-primary h-9 text-sm">
            Book a call <ArrowRight size={16} />
          </a>
          <button className="p-2 md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-white/5 px-5 py-4 md:hidden">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                setOpen(false);
                go(e, l.href);
              }}
              className="py-3 text-ash"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
