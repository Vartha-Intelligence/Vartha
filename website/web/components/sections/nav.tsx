"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BOOKING_URL, NAV } from "@/lib/content";

export function Mark({ className = "h-6 w-6", dark = false }: { className?: string; dark?: boolean }) {
  const line = dark ? "#201F1D" : "#F3F1EC";
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden focusable="false">
      <rect x="1.5" y="1.5" width="57" height="57" fill="none" stroke={line} strokeWidth="3" />
      <path d="M30 3V57M3 30H57" stroke={line} strokeWidth="2" />
      <rect x="5" y="34" width="21" height="21" fill={dark ? "#B68235" : "#E1AD66"} />
    </svg>
  );
}

// The hero holds scroll until it expands, so expand it before jumping to an anchor.
function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#") || href.length < 2) return;
  e.preventDefault();
  window.dispatchEvent(new Event("scrollexpand:expand"));
  requestAnimationFrame(() => {
    if (document.documentElement.classList.contains("lenis")) {
      window.dispatchEvent(new CustomEvent("vartha:goto", { detail: href }));
    } else {
      document.querySelector(href)?.scrollIntoView();
    }
  });
}

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/60 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex min-h-11 items-center gap-3" aria-label="Vartha home">
          <Mark className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" />
          <span className="wordmark text-sm !tracking-[0.18em] sm:!tracking-[0.3em]">VARTHA</span>
        </a>
        <nav className="hidden gap-8 text-sm text-ash md:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="link-draw flex min-h-11 items-center">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-10 !px-4 text-sm sm:!px-5">
            <span>Book<span className="hidden sm:inline">&nbsp;a call</span></span> <ArrowRight size={16} />
          </a>
          <button
            className="flex h-11 w-11 items-center justify-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-white/5 px-6 py-2 md:hidden">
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
