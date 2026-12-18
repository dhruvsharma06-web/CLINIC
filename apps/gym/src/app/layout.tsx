import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders } from "next/font/google";
import "./globals.css";
import { gym } from "@/content/gym";
import { SmoothScroll } from "@demos/ui/SmoothScroll";
import { TopBar } from "@/components/chrome/TopBar";
import { StickyBar } from "@/components/chrome/StickyBar";
import { Footer } from "@/components/sections/Footer";

const display = Big_Shoulders({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-shoulders", display: "swap" });
const text = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

const title = `${gym.full} | Gym in ${gym.locality}, ${gym.city}`;
const description = `${gym.tagline} Strength floor, group classes and coaches in ${gym.locality}. Book a free trial on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(gym.site.url),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: gym.name },
  // Demo: keep the fictional gym out of search results.
  robots: gym.demo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#150604" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('gym-intro'))d.classList.add('intro-seen')}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SmoothScroll />
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
        <StickyBar />
      </body>
    </html>
  );
}
