import { ArrowRight } from "lucide-react";

import { Mark } from "@/components/brand/mark";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Live demo", href: "/demo" },
      { label: "After the dashboard", href: "#after-the-dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "The name", href: "#the-name" },
      { label: "Contact", href: "#book-a-call" },
      { label: "Email", href: "mailto:hello@vartha.co" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy", href: "/privacy" }],
  },
];

export function Footer() {
  return (
    <footer id="book-a-call" className="relative overflow-hidden bg-parchment text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pt-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-5xl leading-none tracking-tight text-ink md:text-7xl">
              VARTHA
            </h2>
            <p className="mt-4 max-w-md text-sm text-ink/70">
              Done-for-you revenue dashboards and follow-up for owner-run businesses.
            </p>
          </div>
          <a
            href="mailto:hello@vartha.co?subject=Book%20a%2020-minute%20call"
            className="inline-flex h-12 w-fit items-center gap-2 rounded-[10px] bg-ink px-6 text-sm font-medium text-parchment hover:bg-ink/90"
          >
            Book a call <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-ink/10 pt-10 sm:grid-cols-3 md:max-w-lg">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-medium uppercase tracking-wider text-ink/50">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-ink/80 hover:text-ink">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-16 text-xs text-ink/50">© 2026 Vartha</p>
      </div>

      <div className="pointer-events-none absolute -bottom-24 -right-24 opacity-90 md:-bottom-40 md:-right-40">
        <Mark
          className="size-[220px] md:size-[380px]"
          lineColor="#201F1D"
          squareColor="#B68235"
        />
      </div>
    </footer>
  );
}
