import { TopBar } from "@/components/chrome/TopBar";
import { StickyBar } from "@/components/chrome/StickyBar";
import { Footer } from "@/components/chrome/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Treatments } from "@/components/sections/Treatments";
import { HomeVisits } from "@/components/sections/HomeVisits";
import { WhyUs } from "@/components/sections/WhyUs";
import { Steps } from "@/components/sections/Steps";
import { Reviews } from "@/components/sections/Reviews";
import { Faq } from "@/components/sections/Faq";
import { Visit } from "@/components/sections/Visit";

/** Section order is fixed by the brief (Part 3). Do not reorder without the lead. */
export default function Home() {
  return (
    <>
      <TopBar />
      <main id="main" className="pb-24 md:pb-0">
        <Hero />
        <About />
        <Treatments />
        <HomeVisits />
        <WhyUs />
        <Steps />
        <Reviews />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
