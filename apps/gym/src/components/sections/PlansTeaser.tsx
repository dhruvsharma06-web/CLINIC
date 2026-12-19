import Link from "next/link";
import { SampleTag } from "@/components/ui/Buttons";
import { Section } from "@/components/ui/Section";
import { gym, inr } from "@/content/gym";

export function PlansTeaser() {
  return (
    <Section
      id="membership"
      title={<>Plans &amp; <span className="outline-text">timetable</span></>}
      aside={<SampleTag>Sample prices</SampleTag>}
    >
      <div className="card p-5 sm:p-8">
        <ul className="grid gap-4 sm:grid-cols-3">
          {gym.plans.slice(0, 3).map((plan) => (
            <li key={plan.id} className="rounded-2xl bg-em-950/50 p-4 ring-1 ring-em-800">
              <h3 className="text-3xl">{plan.name}</h3>
              <p className="mt-3 text-em-200">
                <strong className="text-xl text-em-50">{inr(plan.price)}</strong> / {plan.per}
              </p>
            </li>
          ))}
        </ul>
        <Link
          href="/plans/"
          className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full px-5 text-center font-bold uppercase tracking-wider text-em-50 ring-1 ring-em-600 transition-colors hover:bg-em-900 sm:w-auto sm:px-7"
        >
          See all plans &amp; timetable
        </Link>
      </div>
    </Section>
  );
}
