import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { ServicesTeaser } from "@/components/sections/ServicesTeaser";
import { Stylists } from "@/components/sections/Stylists";
import { Lookbook } from "@/components/sections/Lookbook";
import { Bridal } from "@/components/sections/Bridal";
import { Hygiene } from "@/components/sections/Hygiene";
import { Reviews } from "@/components/sections/Reviews";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesTeaser />
      <Stylists />
      <Lookbook />
      <Bridal />
      <Hygiene />
      <Reviews />
      <Visit />
    </>
  );
}
