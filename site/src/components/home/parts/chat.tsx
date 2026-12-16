import { clinic } from "@/content/clinic";
import { BOOKING_MESSAGE } from "@/lib/links";
import { Icon } from "@/components/ui/Icon";

export type Msg = { kind: "me" | "clinic" | "plan"; text?: string };

export type Step = {
  eyebrow: string;
  title: [string, string, string]; // before, italic word, after
  line: string;
  pill: string;
  msgs: Msg[];
};

const back = clinic.areas.find((a) => a.area === "back");

export const STEPS: Step[] = [
  {
    eyebrow: "Step 01",
    title: ["Message us on ", "WhatsApp", ""],
    line: "Tell us the problem and a time that suits you.",
    pill: "Message",
    msgs: [{ kind: "me", text: BOOKING_MESSAGE }],
  },
  {
    eyebrow: "Step 02",
    title: ["We ", "confirm", " a slot"],
    line: "We reply with a time that fits your day.",
    pill: "Confirm",
    msgs: [
      { kind: "clinic", text: `Thanks! We have a slot open this week. Shall we confirm it for you?` },
      { kind: "me", text: "Yes, please confirm." },
    ],
  },
  {
    eyebrow: "Step 03",
    title: ["A proper ", "assessment", ""],
    line: clinic.fees.show ? clinic.fees.note : "We look at how you move, then explain it simply.",
    pill: "Assessment",
    msgs: [
      {
        kind: "clinic",
        text: `Reminder from ${clinic.shortName}: your assessment is coming up. Please bring any reports or X-rays.`,
      },
    ],
  },
  {
    eyebrow: "Step 04",
    title: ["Your ", "plan", ", in writing"],
    line: "A clear plan and home exercises you can keep up.",
    pill: "Plan",
    msgs: [{ kind: "plan" }],
  },
];

function Plan() {
  const rows = back ? back.notes.slice(0, 3) : [];
  return (
    <div className="w-full max-w-[17rem] rounded-2xl rounded-tl-md bg-white p-3.5 shadow-sm ring-1 ring-line">
      <p className="eyebrow flex items-center gap-1.5 !text-[0.7rem]">
        <Icon name="activity" className="size-3.5" /> Your plan
      </p>
      <dl className="mt-2">
        {rows.map((r) => (
          <div key={r.k} className="flex justify-between gap-3 border-b border-line py-1.5 text-[0.9rem] last:border-0">
            <dt className="text-ink-mute">{r.k}</dt>
            <dd className="font-semibold text-ink">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Bubble({ m }: { m: Msg }) {
  if (m.kind === "plan") return <div className="flex justify-start"><Plan /></div>;
  const me = m.kind === "me";
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[0.95rem] leading-snug text-ink shadow-sm ${
          me ? "rounded-tr-md bg-brand-200" : "rounded-tl-md bg-white ring-1 ring-line"
        }`}
      >
        {m.text}
      </p>
    </div>
  );
}

/** Stacked chat snippet for one step (mobile / reduced motion). */
export function Snippet({ step }: { step: Step }) {
  return (
    <div className="mt-5 space-y-2 rounded-2xl bg-brand-50 p-3 ring-1 ring-line">
      {step.msgs.map((m, i) => (
        <Bubble key={i} m={m} />
      ))}
    </div>
  );
}

/** Phone mockup. Every message is in the DOM; the pinned timeline reveals them by [data-step]. */
export function Phone() {
  return (
    <div
      role="img"
      aria-label="Sample WhatsApp chat showing how booking works"
      className="relative mx-auto h-[min(34rem,72vh)] w-[19rem] rounded-[2.8rem] bg-ink p-2.5 shadow-[var(--shadow-lift)]"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-[#eaf1ed]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" aria-hidden />
        <div className="flex items-center gap-3 bg-brand-700 px-4 pb-3 pt-9 text-white">
          <span className="grid size-9 place-items-center rounded-full bg-white/15 font-serif text-lg">
            {clinic.shortName.slice(0, 1)}
          </span>
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-semibold">{clinic.name}</span>
            <span className="block text-[0.8rem] text-brand-100">{clinic.demo ? "Sample chat · demo" : "Typically replies on WhatsApp"}</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end overflow-hidden px-3 pb-4 pt-3 [mask-image:linear-gradient(to_bottom,transparent,#000_14%)]">
          {STEPS.flatMap((s, si) =>
            s.msgs.map((m, mi) => (
              <div key={`${si}-${mi}`} data-step={si} className="msg overflow-hidden">
                <div className="pb-2">
                  <Bubble m={m} />
                </div>
              </div>
            )),
          )}
        </div>
      </div>
    </div>
  );
}
