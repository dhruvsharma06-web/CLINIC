import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Plans } from "@/components/sections/Plans";
import { Trainers } from "@/components/sections/Trainers";
import { Timetable } from "@/components/sections/Timetable";
import { Results } from "@/components/sections/Results";
import { Facilities } from "@/components/sections/Facilities";
import { FreeTrial } from "@/components/sections/FreeTrial";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Plans />
      <Trainers />
      <Timetable />
      <Results />
      <Facilities />
      <FreeTrial />
      <Visit />
    </>
  );
}
