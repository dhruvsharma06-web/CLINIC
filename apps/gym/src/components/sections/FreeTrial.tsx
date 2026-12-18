"use client";
import { useId, useState } from "react";
import { gym } from "@/content/gym";
import { trialHref } from "@/lib/links";
import { TrialButton } from "@/components/ui/Buttons";
import { Reveal } from "@demos/ui/Reveal";

const GOALS = ["Lose fat", "Build strength", "Get fit", "Mobility/rehab"];
const TIMES = ["Early morning", "Morning", "Evening", "Late evening"];

function Chips({ legend, name, options, value, onChange }: { legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="flex min-h-11 cursor-pointer items-center rounded-full px-4 ring-1 ring-em-700 transition-colors peer-checked:bg-em-50 peer-checked:font-bold peer-checked:text-em-950 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ice">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FreeTrial() {
  const uid = useId();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const parts = [gym.trialMessage, name.trim() && `Name: ${name.trim()}.`, goal && `Goal: ${goal}.`, time && `Preferred time: ${time}.`, note.trim() && `Note: ${note.trim()}`].filter(Boolean);
  const message = parts.join(" ");
  const ready = name.trim().length > 0;
  const input = "mt-2 min-h-12 w-full rounded-2xl bg-em-950/70 px-4 text-em-50 ring-1 ring-em-700 placeholder:text-em-400";
  return (
    <section id="trial" aria-labelledby="trial-h" className="scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-em-500 via-em-600 to-em-800 p-6 sm:p-12 lg:grid lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 id="trial-h" className="text-[clamp(3.4rem,11vw,8.5rem)] text-white">
            First session <span className="outline-text" style={{ WebkitTextStroke: "1.5px #fff" }}>on us.</span>
          </h2>
          <p className="mt-4 max-w-md text-xl text-em-50">Tell us a little. We reply on WhatsApp.</p>
        </div>
        <Reveal className="mt-8 lg:mt-0">
          <div className="card flex flex-col gap-5 bg-em-950/80 p-5 sm:p-7">
            <div>
              <label htmlFor={`${uid}-n`} className="font-semibold">Your name</label>
              <input id={`${uid}-n`} className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="First name" />
            </div>
            <Chips legend="Your goal" name={`${uid}-g`} options={GOALS} value={goal} onChange={setGoal} />
            <Chips legend="Preferred time" name={`${uid}-t`} options={TIMES} value={time} onChange={setTime} />
            <div>
              <label htmlFor={`${uid}-o`} className="font-semibold">Note (optional)</label>
              <textarea id={`${uid}-o`} rows={2} className={`${input} py-3`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Injuries, questions…" />
            </div>
            <div role="group" aria-label="Message preview" className="rounded-2xl bg-em-900 p-4 text-em-100">
              <p className="text-sm font-semibold text-em-300">Your WhatsApp message</p>
              <p className="mt-1">{message}</p>
            </div>
            <TrialButton href={trialHref(message)} className="w-full">Send on WhatsApp</TrialButton>
            <p className="text-em-200" aria-live="polite">{ready ? "Ready. Opens WhatsApp in a new tab." : "Add your name so we know who to reply to."}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
