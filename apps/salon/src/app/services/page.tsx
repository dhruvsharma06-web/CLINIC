import type { Metadata } from "next";
import Link from "next/link";
import { salon } from "@/content/salon";
import { Services } from "@/components/sections/Services";
import { Builder } from "@/components/sections/Builder";
import { BookButton, GhostLink } from "@/components/ui/Buttons";

export const metadata: Metadata = {
  title: `Services & prices | ${salon.name}`,
  description: `Every service at ${salon.name} with sample starting prices. Build your appointment and send it on WhatsApp.`,
};

export default function ServicesPage() {
  return (
    <>
      <header className="bg-blush-50 px-4 pt-28 sm:px-8 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-blush-700">
            <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {salon.name}
            </Link>{" "}
            / Services
          </p>
          <h1 className="mt-2 text-[clamp(3.2rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.03em]">Services &amp; prices</h1>
        </div>
      </header>
      <Services />
      <Builder />
      <section aria-label="Book" className="px-4 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-3xl bg-blush-950 p-8 text-blush-50 sm:p-12">
          <p className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-tight">
            Ready when <em>you are.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <BookButton />
            <GhostLink href="/" className="text-blush-50! ring-blush-50/40! hover:bg-blush-50! hover:text-blush-950!">
              Back to home
            </GhostLink>
          </div>
        </div>
      </section>
    </>
  );
}
