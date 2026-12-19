import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Signature } from "@/components/sections/Signature";
import { MenuSection } from "@/components/sections/MenuSection";
import { Reserve } from "@/components/sections/Reserve";
import { Room } from "@/components/sections/Room";
import { Story } from "@/components/sections/Story";
import { PrivateDining } from "@/components/sections/PrivateDining";
import { Reviews } from "@/components/sections/Reviews";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Signature />
      <MenuSection />
      <Reserve />
      <Room />
      <Story />
      <PrivateDining />
      <Reviews />
      <OrderOnline />
      <Visit />
    </>
  );
}
