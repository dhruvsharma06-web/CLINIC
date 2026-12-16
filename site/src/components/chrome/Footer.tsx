import { clinic } from "@/content/clinic";
import { Year } from "./Year";
import { EXTERNAL, extAttrs, directionsHref, externalHref, telHref, whatsappHref } from "@/lib/links";
import { T } from "@/components/ui/Ph";
import { Icon } from "@/components/ui/Icon";
import { Card } from "@/components/ui/Card";

const SOCIAL = [
  { label: "Instagram", url: clinic.social.instagram },
  { label: "Facebook", url: clinic.social.facebook },
  { label: "Google", url: clinic.social.google },
  { label: "Practo", url: clinic.social.practo },
];

const linkCls =
  "inline-flex min-h-11 items-center gap-3 rounded-xl text-lg font-medium text-brand-50 underline-offset-4 hover:underline";

export function Footer() {
  const year = new Date().getFullYear();
  const mail = clinic.contact.email;
  const mailHref = externalHref(mail) ? `mailto:${mail}` : null;

  return (
    <footer id="footer" className="bg-brand-950 pb-24 text-brand-50 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card as="section" tone="deep" aria-labelledby="f-contact" className="bg-brand-900">
            <h2 id="f-contact" className="mb-4 text-2xl text-white">
              Contact
            </h2>
            <ul className="space-y-1">
              <li>
                <a href={telHref()} className={linkCls}>
                  <Icon name="phone" className="size-5 shrink-0" />
                  <T v={clinic.contact.phoneDisplay} />
                </a>
              </li>
              <li>
                <a href={whatsappHref()} {...extAttrs(whatsappHref())} className={linkCls}>
                  <Icon name="whatsapp" className="size-5 shrink-0" />
                  WhatsApp us
                </a>
              </li>
              <li>
                {mailHref ? (
                  <a href={mailHref} className={`${linkCls} break-all`}>
                    {mail}
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center text-lg">
                    <T v={mail} />
                  </span>
                )}
              </li>
            </ul>
          </Card>

          <Card as="section" tone="deep" aria-labelledby="f-address" className="bg-brand-900">
            <h2 id="f-address" className="mb-4 text-2xl text-white">
              Find us
            </h2>
            <p className="flex items-start gap-3 text-lg">
              <Icon name="map" className="mt-1 size-5 shrink-0" />
              <span>
                <T v={clinic.address.line} />
                <br />
                <T v={clinic.address.landmark} />
              </span>
            </p>
            <a href={directionsHref()} {...extAttrs(directionsHref())} className={`${linkCls} mt-3`}>
              Get directions
            </a>
          </Card>

          <Card
            as="nav"
            tone="deep"
            aria-label="Social links"
            className="bg-brand-900 md:col-span-2 lg:col-span-1"
          >
            <h2 className="mb-4 text-2xl text-white">Follow us</h2>
            <ul className="grid grid-cols-2 gap-x-4">
              {SOCIAL.map((s) => {
                const href = externalHref(s.url);
                return (
                  <li key={s.label}>
                    {href ? (
                      <a href={href} {...EXTERNAL} className={linkCls}>
                        {s.label}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center text-lg">
                        <T v={`[ADD ${s.label.toUpperCase()} URL]`} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-base text-brand-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Reg. No. <T v={clinic.doctor.registrationNo} />
          </p>
          <p>
            &copy; <Year fallback={year} /> <T v={clinic.name} />
          </p>
          <p>{clinic.site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
