import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/Buttons";
import { Card } from "@/components/ui/Card";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-brand-50 px-4">
      <Card className="max-w-lg text-center">
        <p className="font-serif text-8xl font-semibold text-brand-200">404</p>
        <h1 className="mt-2 text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 text-lg text-ink-soft">This page doesn&apos;t exist. Head back home or book on WhatsApp.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-900 px-6 font-semibold text-brand-50 hover:bg-brand-800"
          >
            Back to home
          </Link>
          <WhatsAppButton />
        </div>
      </Card>
    </main>
  );
}
