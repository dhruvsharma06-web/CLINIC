import type { Metadata, Viewport } from "next";
import { Shrikhand, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { cafe } from "@/content/cafe";
import { SmoothScroll } from "@demos/ui/SmoothScroll";
import { TopBar } from "@/components/ui/TopBar";
import { Footer } from "@/components/sections/Footer";
import { StickyBar } from "@/components/ui/StickyBar";
import { CartDockLazy as CartDock } from "@/components/cart/CartDockLazy";
import { cafeJsonLd } from "@/lib/schema";

const shrikhand = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-shrikhand", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

const title = `Café in ${cafe.locality} | ${cafe.name}`;
const description = `${cafe.tagline} Specialty coffee, filter kaapi, bun maska and desserts in ${cafe.locality}, ${cafe.city}. Order on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(cafe.site.url),
  title: { default: title, template: `%s | ${cafe.name}` },
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: cafe.name },
  robots: cafe.demo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#1c0f08" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = cafeJsonLd();
  return (
    <html lang="en-IN" className={`${shrikhand.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('mm-intro'))d.classList.add('intro-seen')}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SmoothScroll />
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
        <StickyBar />
        <CartDock />
        {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      </body>
    </html>
  );
}
