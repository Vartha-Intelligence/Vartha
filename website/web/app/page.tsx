import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { DemoTeaser } from "@/components/sections/demo-teaser";
import { AfterDashboard } from "@/components/sections/after-dashboard";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Faq } from "@/components/sections/faq";
import { GrowSection } from "@/components/sections/grow-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <DemoTeaser />
        <AfterDashboard />
        <HowWeWork />
        <Faq />
        <GrowSection />
      </main>
      <Footer />
    </>
  );
}
