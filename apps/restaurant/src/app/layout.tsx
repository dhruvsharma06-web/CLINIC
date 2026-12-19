import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { restaurant } from "@/content/restaurant";
import { SmoothScroll } from "@demos/ui/SmoothScroll";
import { TopBar } from "@/components/chrome/TopBar";
import { StickyBar } from "@/components/chrome/StickyBar";
import { Footer } from "@/components/sections/Footer";
import { CartDockLazy as CartDock } from "@/components/cart/CartDockLazy";
import { restaurantJsonLd } from "@/lib/schema";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const text = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = `${restaurant.name} | Tandoor & grill in ${restaurant.locality}, ${restaurant.city}`;
const description = `${restaurant.tagline} ${restaurant.cuisine} in ${restaurant.locality}. Reserve a table or order on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.site.url),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: restaurant.name, images: [{ url: restaurant.hero.poster, width: 1280, height: 720, alt: restaurant.hero.alt }] },
  // Demo: keep the fictional restaurant out of search results.
  robots: restaurant.demo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#17060c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = restaurantJsonLd();
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('rs-intro'))d.classList.add('intro-seen')}catch(e){}" }} />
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
