"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { WaIcon } from "@/components/ui/Buttons";
import { whatsappHref } from "@/lib/links";

const TYPES = ["Clinic", "Café", "Restaurant", "Salon", "Gym", "Personal brand", "Other"];
const STYLE_GROUPS: { label: string; items: string[] }[] = [
  { label: "Glass", items: ["Glassmorphism", "Liquid glass (Apple style)"] },
  { label: "Boxed", items: ["Bento grid", "Minimal", "Swiss / grid design", "Data-dense / dashboard"] },
  { label: "Soft and 3D", items: ["Neumorphism", "Claymorphism", "Light skeuomorphism", "3D and immersive", "Chrome / liquid metal"] },
  { label: "Bold", items: ["Neubrutalism", "Brutalism", "Dopamine design", "Kinetic typography", "Scrollytelling"] },
  { label: "Mood", items: ["Dark premium", "Editorial", "Organic / nature-inspired", "Hand-drawn / anti-AI", "Y2K / retro"] },
];
const COLOURS: { name: string; hex: string }[] = [
  { name: "Teal", hex: "#0f766e" },
  { name: "Coffee brown", hex: "#6f4e37" },
  { name: "Violet", hex: "#6d28d9" },
  { name: "Rose", hex: "#e11d48" },
  { name: "Forest green", hex: "#166534" },
  { name: "Ocean blue", hex: "#0369a1" },
  { name: "Terracotta", hex: "#c2410c" },
  { name: "Charcoal", hex: "#374151" },
  { name: "Not sure", hex: "" },
];
const LAYOUTS = ["Bento boxes", "Full-width photos", "Split screen", "Magazine"];
const HEROES = ["Video", "Scroll animation", "3D object", "Photo slideshow", "Big moving headline"];
const MOTION = ["Calm", "Medium", "High energy"];
const PAGES = ["1", "3", "5", "7+"];
const FEATURES = ["WhatsApp button", "WhatsApp cart", "QR menu", "Booking", "Payments", "Gallery", "Reviews", "Google Map", "Extra language", "Admin panel"];
const BUDGETS = ["₹6k–10k", "₹10k–20k", "₹20k+", "Not sure"];

const card = "glass rounded-[2rem] p-5 sm:p-8";
const input = "min-h-12 w-full rounded-2xl border border-v-200 bg-white px-4 text-base text-v-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v-600";
const chipLabel =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-v-200 bg-v-50 px-4 text-base font-medium text-v-900 transition-colors peer-checked:border-v-700 peer-checked:bg-v-700 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-v-600 hover:bg-v-100 peer-checked:hover:bg-v-700";

function Group({ legend, children, hint }: { legend: string; children: ReactNode; hint?: string }) {
  return (
    <fieldset className="mt-6 min-w-0 first:mt-0">
      <legend className="mb-2 text-base font-semibold text-v-950">
        {legend} {hint && <span className="font-normal text-v-700">({hint})</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

/** Wrapper using <label> around input for reliable clicking. */
function Pick({ type, name, value, checked, onChange, children }: { type: "radio" | "checkbox"; name: string; value: string; checked: boolean; onChange: () => void; children?: ReactNode }) {
  return (
    <label className="relative inline-flex">
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={chipLabel}>{children ?? value}</span>
    </label>
  );
}

function StepHead({ n, title }: { n: number; title: string }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 text-2xl font-bold text-v-950">
      <span className="grid size-9 place-items-center rounded-full bg-v-700 text-base text-white" aria-hidden>
        {n}
      </span>
      {title}
    </h3>
  );
}

export function Requirements() {
  const [business, setBusiness] = useState("");
  const [type, setType] = useState("");
  const [style, setStyle] = useState("");
  const [extra, setExtra] = useState("");
  const [colour, setColour] = useState("");
  const [layout, setLayout] = useState("");
  const [hero, setHero] = useState("");
  const [motion, setMotion] = useState("Medium");
  const [signature, setSignature] = useState("");
  const [pages, setPages] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sentHref, setSentHref] = useState("");

  const digits = phone.replace(/[\s-]/g, "").replace(/^(\+?91|0)/, "");
  const phoneOk = /^[6-9]\d{9}$/.test(digits);

  const lines: [string, string][] = [
    ["Business", business.trim()],
    ["Type", type],
    ["Style", [style, extra].filter(Boolean).join(" + ")],
    ["Colour", colour],
    ["Layout", layout],
    ["Hero", hero],
    ["Motion", motion],
    ["Signature feature", signature.trim()],
    ["Pages", pages],
    ["Features", features.join(", ")],
    ["Deadline", deadline],
    ["Budget", budget],
    ["Phone", phoneOk ? digits : phone.trim()],
  ];
  const message = ["Hi Dhruv, website requirements:", ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!phoneOk) {
      setError("Enter a valid 10-digit Indian mobile number, e.g. 9876543210.");
      document.getElementById("req-phone")?.focus();
      return;
    }
    setError("");
    const href = whatsappHref(message);
    setSentHref(href);
    window.open(href, "_blank", "noopener");
  }

  const toggleFeature = (f: string) => setFeatures((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));

  const styleSelect = (id: string, value: string, set: (v: string) => void, placeholder: string) => (
    <select id={id} value={value} onChange={(e) => set(e.target.value)} className={input}>
      <option value="">{placeholder}</option>
      {STYLE_GROUPS.map((g) => (
        <optgroup key={g.label} label={g.label}>
          {g.items.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );

  return (
    <Section id="requirements" className="relative isolate" title="Tell me what you need" lead="Answer what you can. Skip the rest. I will fill the gaps.">
      <div aria-hidden className="pointer-events-none absolute right-8 top-1/4 -z-10 h-72 w-2/3 rounded-full bg-v-400/30 blur-3xl" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <form onSubmit={submit} noValidate className="grid gap-6">
          <div className={card}>
            <StepHead n={1} title="About you" />
            <label htmlFor="req-business" className="mb-2 block text-base font-semibold text-v-950">
              Business name
            </label>
            <input id="req-business" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" className={input} />
            <div className="mt-6">
              <Group legend="Business type">
                {TYPES.map((t) => (
                  <Pick key={t} type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
                ))}
              </Group>
            </div>
            <div className="mt-6">
              <label htmlFor="req-phone" className="mb-2 block text-base font-semibold text-v-950">
                Phone (WhatsApp) <span className="text-v-700">required</span>
              </label>
              <input
                id="req-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-required="true"
                aria-invalid={error ? true : undefined}
                aria-describedby="req-phone-err"
                placeholder="98765 43210"
                className={input}
              />
              <p id="req-phone-err" role="alert" aria-live="polite" className="mt-2 min-h-6 text-base font-medium text-red-700">
                {error}
              </p>
            </div>
          </div>

          <div className={card}>
            <StepHead n={2} title="Look and feel" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="req-style" className="mb-2 block text-base font-semibold text-v-950">
                  Design style
                </label>
                {styleSelect("req-style", style, setStyle, "Choose a style")}
              </div>
              <div>
                <label htmlFor="req-extra" className="mb-2 block text-base font-semibold text-v-950">
                  Mix in a second style <span className="font-normal text-v-700">(optional)</span>
                </label>
                {styleSelect("req-extra", extra, setExtra, "None")}
              </div>
            </div>
            <div className="mt-6">
              <Group legend="Colour">
                {COLOURS.map((c) => (
                  <Pick key={c.name} type="radio" name="colour" value={c.name} checked={colour === c.name} onChange={() => setColour(c.name)}>
                    {c.hex && <span aria-hidden className="size-5 rounded-full ring-2 ring-white/70" style={{ background: c.hex }} />}
                    {c.name}
                  </Pick>
                ))}
              </Group>
              <Group legend="Layout feel">
                {LAYOUTS.map((l) => (
                  <Pick key={l} type="radio" name="layout" value={l} checked={layout === l} onChange={() => setLayout(l)} />
                ))}
              </Group>
              <Group legend="Hero type">
                {HEROES.map((h) => (
                  <Pick key={h} type="radio" name="hero" value={h} checked={hero === h} onChange={() => setHero(h)} />
                ))}
              </Group>
              <fieldset className="mt-6 min-w-0">
                <legend className="mb-2 text-base font-semibold text-v-950">Motion level</legend>
                <div className="grid grid-cols-3 gap-1 rounded-full bg-v-100 p-1">
                  {MOTION.map((m) => (
                    <label key={m} className="relative flex">
                      <input type="radio" name="motion" value={m} checked={motion === m} onChange={() => setMotion(m)} className="peer sr-only" />
                      <span className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full px-2 text-center text-base font-medium text-v-900 peer-checked:bg-v-700 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-v-600">
                        {m}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6">
                <label htmlFor="req-sig" className="mb-2 block text-base font-semibold text-v-950">
                  Signature feature idea <span className="font-normal text-v-700">(optional)</span>
                </label>
                <input id="req-sig" value={signature} onChange={(e) => setSignature(e.target.value)} maxLength={120} className={input} />
              </div>
            </div>
          </div>

          <div className={card}>
            <StepHead n={3} title="Features and budget" />
            <Group legend="Pages needed">
              {PAGES.map((p) => (
                <Pick key={p} type="radio" name="pages" value={p} checked={pages === p} onChange={() => setPages(p)} />
              ))}
            </Group>
            <Group legend="Features wanted">
              {FEATURES.map((f) => (
                <Pick key={f} type="checkbox" name="features" value={f} checked={features.includes(f)} onChange={() => toggleFeature(f)} />
              ))}
            </Group>
            <Group legend="Budget range">
              {BUDGETS.map((b) => (
                <Pick key={b} type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} />
              ))}
            </Group>
            <div className="mt-6 sm:max-w-xs">
              <label htmlFor="req-deadline" className="mb-2 block text-base font-semibold text-v-950">
                Deadline <span className="font-normal text-v-700">(optional)</span>
              </label>
              <input id="req-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={input} />
            </div>
          </div>

          <div className={card}>
            <button
              type="submit"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-[1.05rem] font-semibold text-v-950 shadow-[0_14px_34px_-14px_rgba(241,156,0,.9)] transition-[transform,background-color] duration-200 hover:bg-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v-950 active:scale-[.97] sm:w-auto"
            >
              <WaIcon className="size-5" />
              Send on WhatsApp
            </button>
            <div role="status" aria-live="polite" className="mt-4">
              {sentHref && (
                <p className="rounded-2xl bg-v-100 p-4 text-base text-v-950">
                  Opening WhatsApp… your details are filled in.{" "}
                  <a href={sentHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                    Not opening? Tap here.
                  </a>
                </p>
              )}
            </div>
          </div>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div role="group" aria-label="Message preview" className="glass-dark bg-linear-to-b! from-v-950/75 to-v-900/65 rounded-[2rem] p-5 text-v-100 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-v-300">Message preview</p>
            <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-base leading-relaxed">{message}</pre>
          </div>
        </aside>
      </div>
    </Section>
  );
}
