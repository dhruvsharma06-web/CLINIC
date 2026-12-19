import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { extAttrs } from "@/lib/links";
import { Reveal } from "@demos/ui/Reveal";
import { WorkCard } from "./parts/WorkCard";

const links = [
  { label: "GitHub", href: site.contact.github },
  { label: "LinkedIn", href: site.contact.linkedin },
  { label: "Instagram", href: site.contact.instagram },
  { label: "Full portfolio", href: site.contact.portfolio },
];

export function MyWork() {
  const projects = site.reach.find((r) => r.id === "projects")?.value ?? "25+";
  return (
    <Section id="work" title="My work" lead={`${projects} projects built. These six are live. Open them, or hover to preview.`}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {site.work.map((w, i) => (
          <Reveal key={w.id} delay={i * 0.08} className={`h-full min-w-0`}>
            <WorkCard w={w} large={i === 0} priority={i === 0} />
          </Reveal>
        ))}
      </div>
      <ul className="mt-8 flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...extAttrs(l.href)}
              className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-semibold text-v-950 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-v-700"
            >
              {l.label}
              <span className="sr-only"> (new tab)</span>
              <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
