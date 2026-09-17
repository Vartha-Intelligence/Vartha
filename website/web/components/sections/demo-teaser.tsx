"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { industries } from "@/data/demo-data";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";

export function DemoTeaser() {
  const [active, setActive] = useState(industries[3]?.slug ?? industries[0].slug);

  return (
    <section id="demo" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-3xl text-cream md:text-4xl">Pick your business.</h2>
        <Link
          href={`/demo?industry=${active}`}
          className="inline-flex items-center gap-1.5 text-sm text-brass hover:underline"
        >
          Open the full demo <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {industries.map((ind) => (
          <button
            key={ind.slug}
            onClick={() => setActive(ind.slug)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              active === ind.slug
                ? "border-brass bg-brass/10 text-brass"
                : "border-line text-ash hover:text-cream",
            )}
          >
            {ind.label}
          </button>
        ))}
      </div>

      <div className="mt-8 h-[340px] max-w-md overflow-hidden rounded-2xl border border-line shadow-2xl">
        <DashboardPreview industry={active} variant="compact" />
      </div>
    </section>
  );
}
