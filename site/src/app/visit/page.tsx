import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { BookingBuilder } from "@/components/visit/BookingBuilder";
import { FindUs } from "@/components/visit/FindUs";
import { Prepare } from "@/components/visit/Prepare";
import { VisitHero } from "@/components/visit/VisitHero";

export const metadata: Metadata = { title: "Visit & book", description: "Timings, address, map and WhatsApp booking." };

export default function VisitPage() {
  return (
    <div className="min-h-dvh">
      <VisitHero />
      <Section id="book" eyebrow="Book" title={<>Build your <em className="accent-word">message</em></>} lead="Choose your details and see the WhatsApp message take shape.">
        <BookingBuilder />
      </Section>
      <FindUs />
      <Prepare />
    </div>
  );
}
