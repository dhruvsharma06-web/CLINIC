import Link from "next/link";
import { salon, inr } from "@/content/salon";
import { Section } from "@/components/ui/Section";
import { SampleTag, Arrow } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const lowest = (cat: string) => Math.min(...salon.services.filter((s) => s.cat === cat).map((s) => s.from));

/** Short home teaser: category cards with a "from" price, then a big link to the full /services/ page. */
export function ServicesTeaser() {
  const cats = salon.categories.slice(0, 4);
  return (
    <Section
      id="services"
      lines={["The menu,", <em key="e">by the chair</em>]}
      lead="Hair, colour, skin, nails and bridal. See every service and build your appointment on the next page."
      aside={salon.demo ? <SampleTag>Sample prices</SampleTag> : undefined}
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={i * 0.06} className="h-full">
              <Link href="/services/" className="press group flex h-full min-h-44 flex-col justify-between gap-6 rounded-3xl bg-blush-100 p-6 ring-1 ring-blush-950/10 transition-colors hover:bg-blush-200">
                <div>
                  <h3 className="font-display text-[2rem] leading-tight">{c.label}</h3>
                  <p className="mt-2 text-blush-800">{c.line}</p>
                </div>
                <p className="flex items-baseline gap-2">
                  <span className="text-sm text-blush-700">from</span>
                  <span className="font-display text-[1.75rem] leading-none">{inr(lowest(c.id))}</span>
                </p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-8">
        <Link href="/services/" className="press inline-flex min-h-14 items-center gap-2 rounded-full bg-blush-950 px-8 text-[1.0625rem] font-semibold text-blush-50 hover:bg-blush-900">
          See all services <Arrow className="size-4" />
        </Link>
      </Reveal>
    </Section>
  );
}
