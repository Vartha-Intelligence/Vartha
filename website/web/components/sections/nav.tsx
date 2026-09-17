"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Mark, Wordmark } from "@/components/brand/mark";

const LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "demo", label: "Demo" },
  { id: "after-the-dashboard", label: "After the dashboard" },
  { id: "the-name", label: "The name" },
];

function goTo(id: string) {
  window.dispatchEvent(new Event("scrollexpand:expand"));
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "bg-night-2/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(new Event("resetSection"));
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5"
        >
          <Mark />
          <Wordmark className="text-cream" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className="text-sm text-ash transition-colors hover:text-cream"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <Button size="sm" asChild>
            <a href="#book-a-call">
              Book a call <span aria-hidden>→</span>
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Button size="sm" asChild>
            <a href="#book-a-call">Book a call</a>
          </Button>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="text-cream"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-night-2 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  setOpen(false);
                  goTo(l.id);
                }}
                className="text-left text-sm text-ash hover:text-cream"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
