"use client";

import { useRef, useState } from "react";
import {
  addOnPresets, businessTypes, maintenancePlans, packages, stages,
  type BizType, type PackageId, type PlanId, type Stage,
} from "@/content/business";
import { db, newId } from "@/lib/store";
import { inr, todayIST, waDigits } from "@/lib/format";
import type { AddOn } from "@/lib/types";
import { ui } from "@/lib/ui";
import { Field, describedBy } from "@/components/ui/bits";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";

type Form = {
  name: string; type: BizType; contact: string; phone: string; area: string;
  packageId: PackageId; price: string; addOns: { id: string; name: string; price: string; on: boolean }[];
  startDate: string; previewDate: string; launchDate: string;
  liveUrl: string; domain: string; domainRenewal: string; hostingRenewal: string;
  plan: PlanId; monthlyFee: string; status: Stage; notes: string;
};
type Errors = Partial<Record<"name" | "price" | "phone" | "liveUrl" | "monthlyFee" | "launchDate" | "addOns", string>>;

export const toAmount = (s: string) => {
  const t = s.replace(/[₹,\s]/g, "");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : NaN;
};

function initial(id?: string): Form {
  const c = id ? db.get().clients.find((x) => x.id === id) : undefined;
  const presetIds = new Set<string>(addOnPresets.map((a) => a.id));
  const addOns = [
    ...addOnPresets.map((p) => {
      const has = c?.addOns.find((a) => a.id === p.id);
      return { id: p.id, name: p.name, price: has ? String(has.price) : "", on: !!has };
    }),
    ...(c?.addOns.filter((a) => !presetIds.has(a.id)).map((a) => ({ id: a.id, name: a.name, price: String(a.price), on: true })) ?? []),
  ];
  return {
    name: c?.name ?? "",
    type: c?.type ?? "clinic",
    contact: c?.contact ?? "",
    phone: c?.phone ?? "",
    area: c?.area ?? "",
    packageId: c?.packageId ?? "business",
    price: c ? String(c.price) : "10000",
    addOns,
    startDate: c?.startDate ?? (id ? "" : todayIST()),
    previewDate: c?.previewDate ?? "",
    launchDate: c?.launchDate ?? "",
    liveUrl: c?.liveUrl ?? "",
    domain: c?.domain ?? "",
    domainRenewal: c?.domainRenewal ?? "",
    hostingRenewal: c?.hostingRenewal ?? "",
    plan: c?.plan ?? "none",
    monthlyFee: c?.monthlyFee ? String(c.monthlyFee) : "",
    status: c?.status ?? "lead",
    notes: c?.notes ?? "",
  };
}

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Add the business name.";
  const price = toAmount(f.price);
  if (price === null || Number.isNaN(price)) e.price = "Enter the agreed price in rupees (0 if not decided).";
  if (f.phone.trim()) {
    const d = waDigits(f.phone);
    if (d.length < 10 || d.length > 13) e.phone = "Use a 10-digit mobile number, with or without +91.";
  }
  if (f.liveUrl.trim() && !/^https?:\/\/\S+\.\S+/i.test(f.liveUrl.trim())) e.liveUrl = "Start with https:// (e.g. https://example.in).";
  if (f.plan !== "none") {
    const fee = toAmount(f.monthlyFee);
    if (fee === null || Number.isNaN(fee)) e.monthlyFee = "Enter the monthly fee.";
  }
  if (f.startDate && f.launchDate && f.launchDate < f.startDate) e.launchDate = "Launch can't be before the start date.";
  if (f.addOns.some((a) => a.on && (toAmount(a.price) === null || Number.isNaN(toAmount(a.price))))) e.addOns = "Give every ticked add-on a price (0 if free).";
  return e;
}

export function ClientForm({ id, formId }: { id?: string; formId: string }) {
  const [f, setF] = useState<Form>(() => initial(id));
  const [errors, setErrors] = useState<Errors>({});
  const [custom, setCustom] = useState({ name: "", price: "" });
  const tried = useRef(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (tried.current) setErrors(validate(next));
  };

  const pickPackage = (pid: PackageId) => {
    const preset = packages.find((p) => p.id === pid);
    const prevPreset = packages.find((p) => p.id === f.packageId);
    const priceUntouched = !f.price || (prevPreset && toAmount(f.price) === prevPreset.price);
    setF({ ...f, packageId: pid, price: preset && priceUntouched ? String(preset.price) : f.price });
  };

  const price = toAmount(f.price);
  const addOnTotal = f.addOns.reduce((a, x) => a + (x.on ? toAmount(x.price) || 0 : 0), 0);
  const total = (price && !Number.isNaN(price) ? price : 0) + addOnTotal;

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    tried.current = true;
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const addOns: AddOn[] = f.addOns.filter((a) => a.on).map((a) => ({ id: a.id, name: a.name, price: toAmount(a.price) || 0 }));
    const saved = db.saveClient({
      id: id ?? newId(),
      name: f.name.trim(),
      type: f.type,
      contact: f.contact.trim(),
      phone: f.phone.trim(),
      area: f.area.trim(),
      packageId: f.packageId,
      price: toAmount(f.price) || 0,
      addOns,
      startDate: f.startDate,
      previewDate: f.previewDate,
      launchDate: f.launchDate,
      liveUrl: f.liveUrl.trim(),
      domain: f.domain.trim().replace(/^https?:\/\//, "").replace(/\/$/, ""),
      domainRenewal: f.domainRenewal,
      hostingRenewal: f.hostingRenewal,
      plan: f.plan,
      monthlyFee: f.plan === "none" ? 0 : toAmount(f.monthlyFee) || 0,
      status: f.status,
      notes: f.notes.trim(),
      ...(id && db.get().clients.find((c) => c.id === id)?.sample ? { sample: true } : {}),
    });
    ui.closeSheet();
    ui.toast(id ? `Saved ${saved.name}` : `Added ${saved.name}`);
  };

  const input = (k: keyof Errors | "contact" | "area" | "domain", extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => ({
    id: `cf-${k}`,
    className: "input",
    "aria-invalid": errors[k as keyof Errors] ? true : undefined,
    "aria-describedby": describedBy(`cf-${k}`, errors[k as keyof Errors]),
    ...extra,
  });

  return (
    <form id={formId} onSubmit={submit} noValidate className="space-y-7 pt-1">
      <section className="space-y-4" aria-labelledby="cf-h-biz">
        <h3 id="cf-h-biz" className="sr-only">Business</h3>
        <Field id="cf-name" label="Business name" error={errors.name}>
          <input {...input("name")} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="organization" placeholder="e.g. Smile Lane Dental" data-autofocus />
        </Field>
        <div>
          <p className="field-label">Type</p>
          <Segmented label="Business type" value={f.type} options={businessTypes} onChange={(v) => set("type", v)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="cf-contact" label="Contact person" optional>
            <input {...input("contact")} value={f.contact} onChange={(e) => set("contact", e.target.value)} autoComplete="name" />
          </Field>
          <Field id="cf-phone" label="Phone / WhatsApp" error={errors.phone} optional>
            <input {...input("phone")} type="tel" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="98xxxxxxxx" />
          </Field>
        </div>
        <Field id="cf-area" label="Area" optional>
          <input {...input("area")} value={f.area} onChange={(e) => set("area", e.target.value)} placeholder="e.g. Andheri West" />
        </Field>
      </section>

      <section className="space-y-4 border-t border-ink-100 pt-6">
        <h3 className="text-[15px] font-semibold text-ink-950">Deal</h3>
        <div>
          <p className="field-label">Package</p>
          <Segmented
            size="lg"
            label="Package"
            value={f.packageId}
            options={[
              ...packages.map((p) => ({ id: p.id as PackageId, name: p.name, extra: `${p.from ? "from " : ""}${inr(p.price)}` })),
              { id: "custom" as PackageId, name: "Custom", extra: "your price" },
            ]}
            onChange={pickPackage}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="cf-price" label="Agreed price (₹)" error={errors.price}>
            <input {...input("price")} inputMode="numeric" value={f.price} onChange={(e) => set("price", e.target.value)} className="input tnum" />
          </Field>
          <Field id="cf-status" label="Stage">
            <select id="cf-status" className="input" value={f.status} onChange={(e) => set("status", e.target.value as Stage)}>
              {stages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="field-label">Add-ons</legend>
          <ul id="cf-addOns" tabIndex={-1} className="divide-y divide-ink-100 rounded-xl border border-ink-200 outline-none" aria-describedby={describedBy("cf-addOns", errors.addOns)}>
            {f.addOns.map((a, i) => (
              <li key={a.id} className="flex min-h-12 items-center gap-3 px-3 py-1.5">
                <input
                  id={`cf-ao-${a.id}`}
                  type="checkbox"
                  className="size-5 shrink-0 accent-[var(--ink-950)]"
                  checked={a.on}
                  onChange={(e) => set("addOns", f.addOns.map((x, j) => (j === i ? { ...x, on: e.target.checked } : x)))}
                />
                <label htmlFor={`cf-ao-${a.id}`} className="min-w-0 flex-1 py-2 text-[15px]">{a.name}</label>
                {a.on && (
                  <input
                    aria-label={`${a.name} price in rupees`}
                    inputMode="numeric"
                    className="input tnum w-28 min-h-10 py-1.5 text-right"
                    placeholder="₹ price"
                    value={a.price}
                    onChange={(e) => set("addOns", f.addOns.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))}
                  />
                )}
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-2 px-3 py-2.5">
              <input aria-label="Custom add-on name" className="input min-h-10 flex-1 py-1.5" placeholder="Other add-on" value={custom.name} onChange={(e) => setCustom({ ...custom, name: e.target.value })} />
              <input aria-label="Custom add-on price in rupees" inputMode="numeric" className="input tnum min-h-10 w-28 py-1.5 text-right" placeholder="₹ price" value={custom.price} onChange={(e) => setCustom({ ...custom, price: e.target.value })} />
              <button
                type="button"
                className="btn btn-light btn-sm"
                disabled={!custom.name.trim()}
                onClick={() => {
                  set("addOns", [...f.addOns, { id: newId(), name: custom.name.trim(), price: custom.price, on: true }]);
                  setCustom({ name: "", price: "" });
                }}
              >
                <Icon name="plus" size={16} /> Add
              </button>
            </li>
          </ul>
          {errors.addOns && <p id="cf-addOns-err" className="mt-1.5 text-sm font-medium text-danger">{errors.addOns}</p>}
        </fieldset>

        <div className="flex items-baseline justify-between rounded-xl bg-ink-50 px-4 py-3">
          <span className="text-[15px] text-ink-600">Project value</span>
          <span className="tnum text-lg font-semibold">{inr(total)}</span>
        </div>
      </section>

      <section className="space-y-4 border-t border-ink-100 pt-6">
        <h3 className="text-[15px] font-semibold text-ink-950">Dates</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Field id="cf-startDate" label="Start">
            <input id="cf-startDate" type="date" className="input" value={f.startDate} onChange={(e) => set("startDate", e.target.value)} />
          </Field>
          <Field id="cf-previewDate" label="Free preview">
            <input id="cf-previewDate" type="date" className="input" value={f.previewDate} onChange={(e) => set("previewDate", e.target.value)} />
          </Field>
          <Field id="cf-launchDate" label="Launch" error={errors.launchDate}>
            <input {...input("launchDate")} type="date" value={f.launchDate} onChange={(e) => set("launchDate", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="space-y-4 border-t border-ink-100 pt-6">
        <h3 className="text-[15px] font-semibold text-ink-950">Website</h3>
        <Field id="cf-liveUrl" label="Live URL" error={errors.liveUrl} optional>
          <input {...input("liveUrl")} type="url" inputMode="url" value={f.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} placeholder="https://" />
        </Field>
        <Field id="cf-domain" label="Domain" optional>
          <input {...input("domain")} value={f.domain} onChange={(e) => set("domain", e.target.value)} placeholder="business.in" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field id="cf-domainRenewal" label="Domain renews">
            <input id="cf-domainRenewal" type="date" className="input" value={f.domainRenewal} onChange={(e) => set("domainRenewal", e.target.value)} />
          </Field>
          <Field id="cf-hostingRenewal" label="Hosting renews">
            <input id="cf-hostingRenewal" type="date" className="input" value={f.hostingRenewal} onChange={(e) => set("hostingRenewal", e.target.value)} />
          </Field>
        </div>
      </section>

      <section className="space-y-4 border-t border-ink-100 pt-6">
        <h3 className="text-[15px] font-semibold text-ink-950">Maintenance</h3>
        <Segmented label="Maintenance plan" value={f.plan} options={maintenancePlans} onChange={(v) => set("plan", v)} />
        {f.plan !== "none" && (
          <Field id="cf-monthlyFee" label="Monthly fee (₹)" error={errors.monthlyFee} hint={maintenancePlans.find((p) => p.id === f.plan)?.what}>
            <input {...input("monthlyFee")} inputMode="numeric" value={f.monthlyFee} onChange={(e) => set("monthlyFee", e.target.value)} className="input tnum sm:max-w-[200px]" />
          </Field>
        )}
      </section>

      <section className="space-y-4 border-t border-ink-100 pt-6">
        <Field id="cf-notes" label="Notes" optional>
          <textarea id="cf-notes" className="input" value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="What they want, follow-ups, logins kept where…" />
        </Field>
      </section>
    </form>
  );
}
