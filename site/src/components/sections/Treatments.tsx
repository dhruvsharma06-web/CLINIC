import { clinic } from "@/content/clinic";
import { extAttrs, conditionHref } from "@/lib/links";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Treatments() {
  return (
    <Section id="treatments" eyebrow="What we treat" title="Conditions we treat">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {clinic.treatments.map((t, i) => {
          const big = i < 2;
          const deep = i === 3;
          return (
            <Reveal
              key={t.id}
              delay={(i % 4) * 0.08}
              className={big ? "sm:col-span-2 lg:col-span-2" : i >= 6 ? "lg:col-span-2" : ""}
            >
              <Card
                id={`treatment-${t.id}`}
                interactive
                tone={deep ? "deep" : "white"}
                className="flex h-full flex-col gap-5"
              >
                <span
                  className={`inline-flex ${big ? "size-20" : "size-16"} items-center justify-center rounded-2xl ${
                    deep ? "bg-brand-800 text-brand-100" : "bg-brand-100 text-brand-700"
                  }`}
                >
                  <Icon name={t.icon} className={big ? "size-11" : "size-9"} />
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold">{t.title}</h3>
                  <p className={`mt-2 text-base ${deep ? "text-brand-100" : "text-ink/75"}`}>{t.line}</p>
                </div>
                <a
                  href={conditionHref(t.title)}
                  {...extAttrs(conditionHref(t.title))}
                  className={`inline-flex min-h-11 items-center self-start rounded-full text-base font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${
                    deep ? "text-brand-100" : "text-brand-700"
                  }`}
                >
                  Book <span aria-hidden className="ml-1">→</span>
                  <span className="sr-only"> for {t.title}</span>
                </a>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
