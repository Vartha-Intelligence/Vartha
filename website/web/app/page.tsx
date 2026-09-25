import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { CursorFollowHero } from "@/components/ui/cursor-follow-hero";
import { SplitGridSection } from "@/components/ui/split-grid-section";
import { DemoVideo } from "@/components/ui/demo-video";
import { GridBackdrop } from "@/components/ui/grid-backdrop";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { Hold } from "@/components/ui/hold";
import { Nav } from "@/components/sections/nav";
import { Faq, Footer, Grow, Services, Steps } from "@/components/sections/blocks";
import { BOOKING_URL, MEDIA } from "@/lib/content";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <GridBackdrop />
      <SmoothScroll />
      <Nav />
      <main id="top">
        {/* 1. Demo 1 (business intelligence) expands out of the hero */}
        <ScrollExpandMedia
          bgImageSrc={MEDIA.heroBg}
          media={<DemoVideo stem={MEDIA.dashboard} label="Demo: a live business dashboard" />}
          titleLead="Know your numbers"
          titleTail={<><span className="accent accent-on">before</span> your bank does.</>}
          date="Live from your tools"
          scrollToExpand="Scroll to open the dashboard"
          skipLabel="Skip intro"
          textClassName="font-display text-cream"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg text-ash md:text-xl">
              Done-for-you business intelligence and automation for owner-run businesses. Your Stripe, QuickBooks
              and HubSpot numbers on one live screen, then the automations that fix what it shows.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book a 20-minute call <ArrowRight size={18} /></a>
              <a href="#fix-it" className="btn btn-ghost">Watch the automation demo</a>
            </div>
          </div>
        </ScrollExpandMedia>

        {/* 2. Statement with cursor-follow cards, held on screen for a moment */}
        <Hold extra="25vh">
        <CursorFollowHero
          id="see-it"
          eyebrow="Business intelligence + automation"
          text="See it. Fix it."
          images={MEDIA.cards}
        >
          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
            <p className="max-w-xs text-left text-xs uppercase leading-relaxed tracking-wider text-ash">
              Dashboards that show where money slips. Automations that stop it.
            </p>
            <div className="flex gap-3">
              <a href="#fix-it" className="flex min-h-11 items-center rounded-full border border-cream px-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-cream hover:text-ink">Demos</a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center rounded-full border border-cream bg-cream px-4 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:bg-transparent hover:text-cream">Book a call</a>
            </div>
          </div>
        </CursorFollowHero>
        </Hold>

        {/* 3. Demo 2 (automation) in the bordered split grid */}
        <SplitGridSection
          id="fix-it"
          eyebrow="Demo 2 · Automation"
          heading={<>Then it <span className="accent">fixes</span> what it finds.</>}
          sub="A missed call at 9:42 pm gets answered, booked and confirmed on WhatsApp before anyone wakes up. Your dashboard updates itself."
          actions={<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Set this up for me <ArrowRight size={18} /></a>}
          side={
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={MEDIA.cards[3]}
              alt="Automation steps: missed call, Voice AI answers, job booked, confirmed"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          }
          wide={<DemoVideo stem={MEDIA.automation} label="Demo: an after-hours call handled automatically" />}
          holdWide
          wideCaption={<><span>After-hours calls · live run</span><span>0:14 loop</span></>}
        />

        <Services />
        <Steps />
        <Faq />
        <Grow />
      </main>
      <Footer />
    </>
  );
}
