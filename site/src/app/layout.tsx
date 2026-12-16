import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { clinic, isPlaceholder } from "@/content/clinic";
import { clinicJsonLd } from "@/lib/schema";
import { OG_ALT, OG_SIZE } from "@/lib/images";
import "./globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

const name = isPlaceholder(clinic.name) ? "Physiotherapy Clinic" : clinic.name;
const where = isPlaceholder(clinic.locality) ? "" : ` in ${clinic.locality}`;
const title = `Physiotherapist${where} | ${name}`;
const description = `Physiotherapy for back, neck, knee, shoulder and sports injuries${where}. Book on WhatsApp or call ${name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(clinic.site.url),
  title,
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
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#186361" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so scroll-reveal hidden states only apply with JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-900 focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // JSON-LD built from our own static config at build time (no user input).
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd()).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
