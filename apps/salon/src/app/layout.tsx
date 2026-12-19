import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";
import { salon } from "@/content/salon";
import { SmoothScroll } from "@demos/ui/SmoothScroll";
import { TopBar } from "@/components/chrome/TopBar";
import { StickyBar } from "@/components/chrome/StickyBar";
import { Footer } from "@/components/sections/Footer";

const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni", display: "swap" });
const text = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans", display: "swap" });

const title = `${salon.name} | Hair, skin & bridal studio in ${salon.locality}, ${salon.city}`;
const description = `${salon.tagline} Cuts, colour, facials, nails and bridal in ${salon.locality}. Book an appointment on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(salon.site.url),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: salon.name, images: [{ url: "/media/hero.webp", width: 576, height: 720, alt: "A stylist blow-drying a client's hair at Fringe & Fable" }] },
  // Demo: keep the fictional salon out of search results.
  robots: salon.demo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#fbf6f3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(!localStorage.getItem('sl-intro')&&matchMedia('(prefers-reduced-motion: no-preference)').matches)d.classList.add('sl-wait')}catch(e){}" }} />
        <link rel="preload" as="image" href="/media/hero.webp" fetchPriority="high" />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SmoothScroll />
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
        <StickyBar />
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
