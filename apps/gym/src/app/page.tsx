import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { PlansTeaser } from "@/components/sections/PlansTeaser";
import { Trainers } from "@/components/sections/Trainers";
import { Results } from "@/components/sections/Results";
import { Facilities } from "@/components/sections/Facilities";
import { FreeTrial } from "@/components/sections/FreeTrial";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <PlansTeaser />
      <Trainers />
      <Results />
      <Facilities />
      <FreeTrial />
      <Visit />
    </>
  );
}
