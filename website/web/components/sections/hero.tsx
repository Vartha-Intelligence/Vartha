"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";
import { Button } from "@/components/ui/button";

const INTEGRATIONS = ["Stripe", "QuickBooks", "HubSpot", "Google Sheets"];

export function Hero() {
  return (
    <div id="top">
      <ScrollExpandMedia
        media={<DashboardPreview industry="hvac" variant="compact" />}
        bgImageSrc="/art/hero-harvest.webp"
        titleLead="Know your numbers"
        titleTail={
          <>
            <em className="font-display italic text-brass">before</em> your bank does.
          </>
        }
        date="Live from your tools"
        scrollToExpand="Scroll to open the dashboard"
        skipLabel="Skip intro"
        textClassName="font-display text-cream"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
          <p className="text-balance text-base text-ash md:text-lg">
            Done-for-you revenue dashboards for owner-run businesses. Your Stripe,
            QuickBooks and HubSpot numbers on one live screen, saved to your phone like
            an app.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a href="#book-a-call">
                Book a 20-minute call <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/demo">Try the live demo</Link>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ash">
            {INTEGRATIONS.map((name, i) => (
              <span key={name} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden>·</span>}
                {name}
              </span>
            ))}
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
