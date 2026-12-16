import type { Metadata } from "next";
import { TreatHero } from "@/components/treatments/TreatHero";
import { ConditionsGrid } from "@/components/treatments/ConditionsGrid";
import { Packages } from "@/components/treatments/Packages";
import { HomeVisits } from "@/components/treatments/HomeVisits";
import { Faq } from "@/components/treatments/Faq";

export const metadata: Metadata = { title: "Treatments", description: "Conditions we treat, home visits, fees and FAQ." };

export default function TreatmentsPage() {
  return (
    <>
      <TreatHero />
      <ConditionsGrid />
      <Packages />
      <HomeVisits />
      <Faq />
    </>
  );
}
