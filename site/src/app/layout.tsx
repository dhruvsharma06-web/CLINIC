import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import { clinic, isPlaceholder } from "@/content/clinic";
import { clinicJsonLd } from "@/lib/schema";
import { OG_ALT, OG_SIZE } from "@/lib/images";
import { TopBar } from "@/components/chrome/TopBar";
import { Footer } from "@/components/chrome/Footer";
import { StickyBar } from "@/components/chrome/StickyBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });

const name = isPlaceholder(clinic.name) ? "Physiotherapy Clinic" : clinic.name;
const where = isPlaceholder(clinic.locality) ? "" : ` in ${clinic.locality}`;
const title = `Physiotherapist${where} | ${name}`;
const description = `Physiotherapy for back, neck, knee, shoulder and sports injuries${where}. Book on WhatsApp or call ${name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(clinic.site.url),
  title: { default: title, template: `%s | ${name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: name,
    images: [{ url: "/og.png", ...OG_SIZE, alt: OG_ALT, type: "image/png" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [{ url: "/og.png", alt: OG_ALT }] },
  // Declared explicitly: setting `icons` in config replaces the file-based icon.svg link.
  // Demo builds are kept out of search results.
  robots: clinic.demo ? { index: false, follow: false } : undefined,
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#f0f5f2" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = clinicJsonLd();
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so scroll-reveal hidden states only apply with JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <div aria-hidden className="backdrop" />
        <SmoothScroll />
        <TopBar />
        <main id="main" className="pb-24 md:pb-0">
          {children}
        </main>
        <Footer />
        <StickyBar />
        {jsonLd && (
          <script
            type="application/ld+json"
            // JSON-LD built from our own static config at build time (no user input).
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
      </body>
    </html>
  );
}
