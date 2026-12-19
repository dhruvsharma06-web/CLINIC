import { Hero } from "@/components/sections/Hero";
import { DemoGallery } from "@/components/sections/DemoGallery";
import { Reel } from "@/components/sections/Reel";
import { DesignStyles } from "@/components/sections/DesignStyles";
import { Packages } from "@/components/sections/Packages";
import { AddOns } from "@/components/sections/AddOns";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MyWork } from "@/components/sections/MyWork";
import { Requirements } from "@/components/sections/Requirements";
import { About } from "@/components/sections/About";

/** Section order follows the showcase brief (the colour tone picker lives inside DesignStyles). */
export default function Home() {
  return (
    <>
      <Hero />
      <Reel />
      <DemoGallery />
      <DesignStyles />
      <Packages />
      <AddOns />
      <HowItWorks />
      <MyWork />
      <Requirements />
      <About />
    </>
  );
}
