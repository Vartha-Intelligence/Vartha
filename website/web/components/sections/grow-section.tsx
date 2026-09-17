"use client";

import { ArrowRight } from "lucide-react";

import { GenerativeTree } from "@/components/ui/generative-tree";
import { Button } from "@/components/ui/button";

export function GrowSection() {
  return (
    <section id="the-name" className="relative h-[90vh] min-h-[560px] overflow-hidden">
      <div className="absolute inset-0">
        <GenerativeTree size={1.1} particleAmount={0.8} opacity={0.6} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_50%_50%,rgba(26,25,23,0.9),transparent)]" />
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-ash">Vārttā</p>
        <p className="max-w-[60ch] font-display text-lg italic text-ash">
          In Kautilya&apos;s Arthashastra, vārttā is one of the four branches of
          knowledge. It covers farming, cattle and trade: the part that keeps
          everything else running.
        </p>
        <h2 className="font-display text-4xl text-cream md:text-5xl">
          Grow what you can see.
        </h2>
        <div className="pointer-events-auto">
          <Button size="lg" asChild>
            <a href="#book-a-call">
              Book a 20-minute call <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
