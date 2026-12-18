import { site } from "@/content/site";
import { whatsappHref } from "@/lib/links";

export function Footer() {
  return (
    <footer className="bg-v-950 px-4 pb-32 pt-16 text-v-200 sm:px-8 md:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="display text-4xl text-white sm:text-5xl">{site.owner}</p>
          <p className="mt-2 text-lg">{site.tagline}.</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          <li>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold ring-1 ring-white/20 hover:bg-white/10">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold ring-1 ring-white/20 hover:bg-white/10">
              Instagram {site.contact.instagramHandle}
            </a>
          </li>
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-v-300">
        © {new Date().getFullYear()} {site.owner}. Demo businesses shown here are fictional.
      </p>
    </footer>
  );
}
