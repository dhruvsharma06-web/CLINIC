import { clinic } from "@/content/clinic";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/Ph";

const TONES = ["deep", "tint", "white"] as const;

export function WhyUs() {
  return (
    <Section id="why" eyebrow="Why choose us" title="Care you can trust">
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
        {clinic.whyUs.map((w, i) => {
          const deep = TONES[i % 3] === "deep";
          return (
            <Reveal key={i} delay={i * 0.1}>
              <Card tone={TONES[i % 3]} className="flex h-full flex-col gap-5 lg:min-h-72">
                <span
                  className={`inline-flex size-20 items-center justify-center rounded-3xl ${
                    deep ? "bg-brand-800 text-brand-100" : "bg-brand-50 text-brand-700"
                  }`}
                >
                  <Icon name={w.icon} className="size-12" />
                </span>
                <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">
                  <T v={w.title} />
                </h3>
                <p className={`text-base ${deep ? "text-brand-100" : "text-ink/75"}`}>
                  <T v={w.line} />
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
