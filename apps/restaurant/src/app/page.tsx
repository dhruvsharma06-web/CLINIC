import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Signature } from "@/components/sections/Signature";
import { MenuTeaser } from "@/components/sections/MenuTeaser";
import { Reserve } from "@/components/sections/Reserve";
import { Room } from "@/components/sections/Room";
import { Story } from "@/components/sections/Story";
import { PrivateDining } from "@/components/sections/PrivateDining";
import { Reviews } from "@/components/sections/Reviews";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Signature />
      <MenuTeaser />
      <Reserve />
      <Room />
      <Story />
      <PrivateDining />
      <Reviews />
      <Visit />
    </>
  );
}
