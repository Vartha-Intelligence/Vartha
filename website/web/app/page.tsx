import { ArrowRight } from "lucide-react";

import { Nav } from "@/components/sections/nav";
import { Services } from "@/components/sections/services";
import { Steps } from "@/components/sections/steps";
import { Faq } from "@/components/sections/faq";
import { GrowSection } from "@/components/sections/grow-section";
import { Footer } from "@/components/sections/footer";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { CursorFollowHero } from "@/components/ui/cursor-follow-hero";
import { SplitGridSection } from "@/components/ui/split-grid-section";
import { DemoVideo } from "@/components/ui/demo-video";
import { GridBackdrop } from "@/components/ui/grid-backdrop";
import { BOOKING_URL, MEDIA } from "@/lib/content";

export default function Home() {
  return (
    <>
      <GridBackdrop />
      <Nav />
      <main id="top">
        <ScrollExpandMedia
          bgImageSrc={MEDIA.heroBg}
          media={<DemoVideo stem={MEDIA.dashboard} label="Demo: a live business dashboard" />}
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
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg text-ash md:text-xl">
              Done-for-you business intelligence and automation for owner-run businesses. Your
              Stripe, QuickBooks and HubSpot numbers on one live screen, then the automations
              that fix what it shows.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={BOOKING_URL} className="btn btn-primary">
                Book a 20-minute call <ArrowRight size={18} />
              </a>
              <a href="#fix-it" className="btn btn-ghost">
                Watch the automation demo
              </a>
            </div>
          </div>
        </ScrollExpandMedia>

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
              <a
                href="#fix-it"
                className="rounded-full border border-cream px-4 py-2 text-[11px] font-semibold uppercase tracking-widest transition-colors hover:bg-cream hover:text-ink"
              >
                Demos
              </a>
              <a
                href={BOOKING_URL}
                className="rounded-full border border-cream bg-cream px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-ink transition-colors hover:bg-transparent hover:text-cream"
              >
                Book a call
              </a>
            </div>
          </div>
        </CursorFollowHero>

        <SplitGridSection
          id="fix-it"
          eyebrow="Demo 2 · Automation"
          heading={
            <>
              Then it <em className="text-brass">fixes</em> what it finds.
            </>
          }
          sub="A missed call at 9:42 pm gets answered, booked and confirmed on WhatsApp before anyone wakes up. Your dashboard updates itself."
          actions={
            <a href={BOOKING_URL} className="btn btn-primary">
              Set this up for me <ArrowRight size={18} />
            </a>
          }
          side={
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={MEDIA.cards[3]}
              alt="Automation steps: missed call, Voice AI answers, job booked, confirmed"
              className="h-full w-full object-cover"
            />
          }
          wide={<DemoVideo stem={MEDIA.automation} label="Demo: an after-hours call handled automatically" />}
          wideCaption={
            <>
              <span>After-hours calls · live run</span>
              <span>0:14 loop</span>
            </>
          }
        />

        <Services />
        <Steps />
        <Faq />
        <GrowSection />
      </main>
      <Footer />
    </>
  );
}
