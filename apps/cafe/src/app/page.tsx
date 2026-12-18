import { Hero } from "@/components/intro/Hero";
import { SignatureReel } from "@/components/sections/SignatureReel";
import { MenuSection } from "@/components/sections/MenuSection";
import { Story } from "@/components/sections/Story";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { OrderElsewhere } from "@/components/sections/OrderElsewhere";
import { Instagram } from "@/components/sections/Instagram";
import { Visit } from "@/components/sections/Visit";

/** Section order follows the café brief, Part 3. */
export default function Home() {
  return (
    <>
      <Hero />
      <SignatureReel />
      <MenuSection />
      <Story />
      <Gallery />
      <Reviews />
      <OrderElsewhere />
      <Instagram />
      <Visit />
    </>
  );
}
