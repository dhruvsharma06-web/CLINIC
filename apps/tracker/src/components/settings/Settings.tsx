"use client";

import { useRef, useState } from "react";
import { clientsCsv, download, expensesCsv, paymentsCsv } from "@/lib/csv";
import { parseData } from "@/lib/schema";
import { db, useData } from "@/lib/store";
import { useToday } from "@/lib/hooks";
import { ui } from "@/lib/ui";
import type { Profile } from "@/lib/types";
import { CardHead, Field, LoadingPage, PageHeader } from "@/components/ui/bits";
import { Icon } from "@/components/ui/Icon";

function ProfileForm({ profile }: { profile: Profile }) {
  const [p, setP] = useState(profile);
  const dirty = JSON.stringify(p) !== JSON.stringify(profile);
  const f = (k: keyof Profile, label: string, hint?: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={`pr-${k}`} label={label} hint={hint}>
      <input id={`pr-${k}`} aria-describedby={hint ? `pr-${k}-hint` : undefined} className="input" value={p[k]} onChange={(e) => setP({ ...p, [k]: e.target.value })} {...extra} />
    </Field>
  );
  return (
    <form
      className="mt-4 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        db.saveProfile({ ...p, name: p.name.trim() || profile.name, brand: p.brand.trim() || profile.brand, signOff: p.signOff.trim() || profile.signOff });
        ui.toast("Profile saved");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {f("name", "Your name", "Printed on receipts.", { autoComplete: "name" })}
        {f("brand", "Business name")}
        {f("phone", "Your phone", "Optional, shown on receipts.", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
        {f("upi", "UPI ID", "Optional. Added to payment reminders.", { placeholder: "name@bank" })}
        {f("signOff", "Sign-off in WhatsApp messages")}
      </div>
      <button type="submit" className="btn btn-dark" disabled={!dirty}>Save profile</button>
    </form>
  );
}

export function Settings() {
  const data = useData();
  const today = useToday();
  const file = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  if (!data || !today) return <LoadingPage />;
  const error = db.error();
  const samples = data.clients.filter((c) => c.sample).length;
  const stamp = today;

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    setImportMsg(null);
    let parsed: unknown;
    try {
      if (f.size > 20 * 1024 * 1024) throw new Error("too big");
      parsed = JSON.parse(await f.text());
    } catch {
      setImportMsg({ ok: false, text: "That file isn't a readable JSON backup." });
      return;
    } finally {
      if (file.current) file.current.value = "";
    }
    const res = parseData(parsed);
    if (!res.ok) {
      setImportMsg({ ok: false, text: res.error });
      return;
    }
    const d = res.data;
    ui.confirm({
      title: "Replace all data with this backup?",
      body: `It has ${d.clients.length} clients, ${d.payments.length} payments and ${d.expenses.length} expenses${res.skipped ? ` (${res.skipped} invalid entries skipped)` : ""}. What's here now will be replaced.`,
      action: "Replace data",
      onConfirm: () => {
        const before = JSON.parse(db.exportJSON());
        db.replaceAll(d);
        setImportMsg({ ok: true, text: `Imported ${d.clients.length} clients and ${d.payments.length} payments.` });
        ui.toast("Backup imported", () => {
          const r = parseData(before);
          if (r.ok) db.replaceAll(r.data);
        });
      },
    });
  };

  return (
    <div className="max-w-[860px]">
      <PageHeader title="Settings" sub="Your details, backups and data." />

      {error && (
        <p role="alert" className="mb-4 flex items-center gap-2 rounded-2xl bg-danger-bg px-4 py-3 text-[15px] font-medium text-danger">
          <Icon name="alert" size={18} />
          {error}
        </p>
      )}

      <div className="space-y-4">
        <section className="card rise flex flex-col gap-4 p-5 sm:flex-row lg:p-6">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-950 text-white"><Icon name="lock" size={19} /></span>
          <div className="text-[15px] leading-relaxed text-ink-700">
            <h2 className="text-[17px] font-semibold text-ink-950">Your data lives only on this device</h2>
            <p className="mt-1">It&apos;s stored in this browser and never sent anywhere. Clearing browser data deletes it, so <strong className="font-semibold text-ink-950">export a backup every week</strong> and keep it in Drive or email.</p>
            <p className="mt-2">There&apos;s no login. If you put this app online, protect the address (for example with Cloudflare Access) so only you can open it.</p>
          </div>
        </section>

        <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 1 }}>
          <CardHead title="Profile" sub="Used on receipts and in reminder messages." />
          <ProfileForm key={JSON.stringify(data.profile)} profile={data.profile} />
        </section>

        <section id="backup" className="card rise scroll-mt-20 p-5 lg:p-6" style={{ ["--i" as string]: 2 }}>
          <CardHead title="Backup and restore" sub={`${data.clients.length} clients · ${data.payments.length} payments · ${data.expenses.length} expenses`} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-dark" onClick={() => { download(`ledger-backup-${stamp}.json`, db.exportJSON(), "application/json"); ui.toast("Backup downloaded"); }}>
              <Icon name="download" size={18} />
              Export backup (JSON)
            </button>
            <button type="button" className="btn btn-light" onClick={() => file.current?.click()}>
              <Icon name="upload" size={18} />
              Import backup
            </button>
            <input ref={file} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => onFile(e.target.files?.[0])} />
          </div>
          {importMsg && (
            <p role="status" className={`mt-3 text-[15px] font-medium ${importMsg.ok ? "text-mint-800" : "text-danger"}`}>{importMsg.text}</p>
          )}
          <h3 className="mt-6 text-[15px] font-semibold">Spreadsheets (CSV)</h3>
          <p className="text-sm text-ink-600">Opens in Excel or Google Sheets. For your CA or your own records.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn btn-light btn-sm" onClick={() => download(`clients-${stamp}.csv`, clientsCsv(data), "text/csv;charset=utf-8")}>
              <Icon name="download" size={16} /> Clients
            </button>
            <button type="button" className="btn btn-light btn-sm" onClick={() => download(`payments-${stamp}.csv`, paymentsCsv(data), "text/csv;charset=utf-8")}>
              <Icon name="download" size={16} /> Payments
            </button>
            <button type="button" className="btn btn-light btn-sm" onClick={() => download(`expenses-${stamp}.csv`, expensesCsv(data), "text/csv;charset=utf-8")}>
              <Icon name="download" size={16} /> Expenses
            </button>
          </div>
        </section>

        <section className="card rise p-5 lg:p-6" style={{ ["--i" as string]: 3 }}>
          <CardHead title="Sample data" sub="Made-up clients to try the app. Clearly marked, cleared in one click." />
          <div className="mt-4 flex flex-wrap gap-2">
            {samples ? (
              <button type="button" className="btn btn-light" onClick={() => { db.clearSample(); ui.toast("Sample data cleared"); }}>
                <Icon name="x" size={18} />
                Clear sample data ({samples} clients)
              </button>
            ) : (
              <button type="button" className="btn btn-light" onClick={() => { db.loadSample(today); ui.toast("Sample data loaded"); }}>
                <Icon name="sparkle" size={18} />
                Load sample data
              </button>
            )}
          </div>
          <p className="mt-3 text-sm text-ink-500">Tip: opening the app with <code className="rounded bg-ink-100 px-1">?sample=1</code> on an empty device loads it too.</p>
        </section>

        <section className="card rise border-danger/25 p-5 lg:p-6" style={{ ["--i" as string]: 4 }}>
          <CardHead title="Reset" sub="Deletes every client, payment and expense on this device. Your profile stays." />
          <button
            type="button"
            className="btn mt-4 border border-danger/30 bg-white text-danger hover:bg-danger-bg"
            onClick={() =>
              ui.confirm({
                title: "Delete all data on this device?",
                body: "Clients, payments and expenses will be removed. Export a backup first if you might need them.",
                action: "Delete everything",
                onConfirm: () => {
                  const before = JSON.parse(db.exportJSON());
                  db.reset();
                  ui.toast("All data deleted", () => {
                    const r = parseData(before);
                    if (r.ok) db.replaceAll(r.data);
                  });
                },
              })
            }
          >
            <Icon name="trash" size={18} />
            Reset all data
          </button>
        </section>
      </div>
    </div>
  );
}
