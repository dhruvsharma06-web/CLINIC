import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Builder } from "@/components/sections/Builder";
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
      <Services />
      <Builder />
      <Stylists />
      <Lookbook />
      <Bridal />
      <Hygiene />
      <Reviews />
      <Visit />
    </>
  );
}
