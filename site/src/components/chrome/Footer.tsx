import Link from "next/link";
import { clinic } from "@/content/clinic";
import { ROUTES } from "@/lib/routes";
import { directionsHref, extAttrs, externalHref, telHref, whatsappHref } from "@/lib/links";
import { T } from "@/components/ui/Ph";
import { LogoMark } from "./Logo";
import { Year } from "./Year";

const SOCIAL = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "google", label: "Google" },
  { key: "practo", label: "Practo" },
] as const;

const linkCls = "inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="footer" className="mt-12 border-t border-line bg-white/60 pb-28 backdrop-blur-sm md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <LogoMark className="size-11" />
            <div>
              <p className="font-serif text-2xl text-ink">{clinic.name}</p>
              <p className="text-base text-ink-soft">
                Physiotherapy in <T v={clinic.locality} />, <T v={clinic.city} />
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-base text-ink-mute">
            Reg. No. <T v={clinic.doctor.registrationNo} /> · <T v={clinic.doctor.name} />, <T v={clinic.doctor.degrees} />
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="eyebrow mb-3">Pages</p>
          <ul>
            {ROUTES.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={linkCls}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow mb-3">Contact</p>
          <ul>
            <li>
              <a href={telHref()} className={linkCls}>
                <T v={clinic.contact.phoneDisplay} />
              </a>
            </li>
            <li>
              <a href={whatsappHref()} {...extAttrs(whatsappHref())} className={linkCls}>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={directionsHref()} {...extAttrs(directionsHref())} className={linkCls}>
                Directions
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-3">Follow</p>
          <ul className="flex flex-wrap gap-x-5">
            {SOCIAL.map((s) => {
              const href = externalHref(clinic.social[s.key]);
              return (
                <li key={s.key}>
                  {href ? (
                    <a href={href} {...extAttrs(href)} className={linkCls}>
                      {s.label}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center">
                      <T v={`[ADD ${s.label.toUpperCase()} URL]`} />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-ink-mute sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; <Year fallback={year} /> {clinic.name} · {clinic.site.credit}
          </p>
          {clinic.demo && (
            <p className="max-w-xl md:text-right">
              <span className="mr-2 rounded-full bg-brand-100 px-2 py-0.5 font-semibold text-brand-800">Demo</span>
              Fictional clinic for a website showcase. Names, numbers, prices and reviews are sample content. Not medical advice.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
