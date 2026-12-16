import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { StepsLine } from "./parts3/StepsLine";

const STEPS = [
  { n: "1", title: "Book", line: "Message us on WhatsApp or call." },
  { n: "2", title: "Get assessed", line: "A full check of your pain and movement." },
  { n: "3", title: "Start treatment", line: "A plan made for you." },
];

export function Steps() {
  return (
    <Section id="steps" eyebrow="Your first visit" title="Three simple steps">
      <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
        <StepsLine />
        {STEPS.map((s, i) => (
          <li key={s.n} className="relative z-10">
            <Reveal delay={i * 0.12} className="h-full">
              <Card tone={i === 2 ? "deep" : "white"} className="h-full">
                <span
                  aria-hidden
                  className={`font-serif text-8xl font-semibold leading-none ${i === 2 ? "text-brand-300" : "text-brand-200"}`}
                >
                  {s.n}
                </span>
                <h3 className="mt-3 text-2xl font-semibold">
                  <span className="sr-only">Step {s.n}: </span>
                  {s.title}
                </h3>
                <p className={`mt-2 text-base ${i === 2 ? "text-brand-100" : "text-ink/75"}`}>{s.line}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal delay={0.2} className="mt-10 flex justify-center">
        <WhatsAppButton />
      </Reveal>
    </Section>
  );
}
