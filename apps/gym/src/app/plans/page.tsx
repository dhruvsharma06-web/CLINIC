import type { Metadata } from "next";
import { FreeTrial } from "@/components/sections/FreeTrial";
import { Plans } from "@/components/sections/Plans";
import { Timetable } from "@/components/sections/Timetable";
import { gym } from "@/content/gym";

const title = `Plans & timetable | ${gym.name}`;
const description = `Explore membership plans, check the weekly class timetable and book a free trial at ${gym.name}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: gym.name },
};

export default function PlansPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-8 sm:pt-32">
        <h1 className="text-[clamp(3.5rem,10vw,9rem)]">
          Plans &amp; <span className="outline-text">timetable</span>
        </h1>
      </div>
      <Plans />
      <Timetable />
      <FreeTrial />
    </>
  );
}
