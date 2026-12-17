import { ArrowRight } from "lucide-react";
import { BOOKING_URL, FIX_IT, HERO, MEDIA, SEE_IT } from "@content";
import { homeJsonLd } from "@core";
import { JsonLd } from "../seo/json-ld";
import { CursorFollowHero } from "../widgets/cursor-follow-hero";
import { DemoVideo } from "../widgets/demo-video";
import { GridBackdrop } from "../widgets/grid-backdrop";
import { Hold } from "../widgets/hold";
import { ScrollExpandMedia } from "../widgets/scroll-expansion-hero";
import { SmoothScroll } from "../widgets/smooth-scroll";
import { SplitGridSection } from "../widgets/split-grid-section";
import { Nav } from "../sections/nav";
import { Faq } from "../sections/faq";
import { Footer } from "../sections/footer";
import { Grow } from "../sections/grow";
import { Services } from "../sections/services";
import { Steps } from "../sections/steps";


export function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <GridBackdrop />
      <SmoothScroll />
      <Nav />
      <main id="top">
        {/* 1. Demo 1 (business intelligence) expands out of the hero */}
        <ScrollExpandMedia
          bgImageSrc={MEDIA.heroBg}
          media={<DemoVideo stem={MEDIA.dashboard} label={HERO.videoLabel} />}
          titleLead={HERO.titleLead}
          titleTail={<><span className="accent accent-on">{HERO.titleAccent}</span>{HERO.titleTail}</>}
          date={HERO.kicker}
          scrollToExpand={HERO.scrollHint}
          skipLabel={HERO.skip}
          textClassName="font-display text-cream"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-lg text-ash md:text-xl">{HERO.intro}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{HERO.primaryCta} <ArrowRight size={18} /></a>
              <a href="#fix-it" className="btn btn-ghost">{HERO.secondaryCta}</a>
            </div>
          </div>
        </ScrollExpandMedia>

        {/* 2. Statement with cursor-follow cards, held on screen for a moment */}
        <Hold extra="25vh">
        <CursorFollowHero
          id="see-it"
          eyebrow={SEE_IT.eyebrow}
          text={SEE_IT.text}
          images={MEDIA.cards}
        >
          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
            <p className="max-w-xs text-left text-xs uppercase leading-relaxed tracking-wider text-ash">
              {SEE_IT.note}
            </p>
            <div className="flex gap-3">
              <a href="#fix-it" className="flex min-h-11 items-center rounded-full border border-cream px-4 text-xs font-semibold uppercase tracking-widest transition-colors hover:bg-cream hover:text-ink">{SEE_IT.demosCta}</a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center rounded-full border border-cream bg-cream px-4 text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:bg-transparent hover:text-cream">{SEE_IT.bookCta}</a>
            </div>
          </div>
        </CursorFollowHero>
        </Hold>

        {/* 3. Demo 2 (automation) in the bordered split grid */}
        <SplitGridSection
          id="fix-it"
          eyebrow={FIX_IT.eyebrow}
          heading={<>{FIX_IT.headingLead}<span className="accent">{FIX_IT.headingAccent}</span>{FIX_IT.headingTail}</>}
          sub={FIX_IT.sub}
          actions={<a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{FIX_IT.cta} <ArrowRight size={18} /></a>}
          side={
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={MEDIA.cards[3]}
              alt={FIX_IT.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          }
          wide={<DemoVideo stem={MEDIA.automation} label={FIX_IT.videoLabel} />}
          holdWide
          wideCaption={<><span>{FIX_IT.captionLeft}</span><span>{FIX_IT.captionRight}</span></>}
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
