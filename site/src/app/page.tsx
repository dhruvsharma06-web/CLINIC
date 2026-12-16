import { Hero } from "@/components/home/Hero";
import { Explorer } from "@/components/home/Explorer";
import { StatsBand } from "@/components/home/StatsBand";
import { Journey } from "@/components/home/Journey";
import { Doctor } from "@/components/home/Doctor";
import { ReviewsMarquee } from "@/components/home/ReviewsMarquee";
import { CtaBand } from "@/components/home/CtaBand";

/** Home. Section order owned by the lead. */
export default function Home() {
  return (
    <>
      <Hero />
      <Explorer />
      <StatsBand />
      <Journey />
      <Doctor />
      <ReviewsMarquee />
      <CtaBand />
    </>
  );
}
