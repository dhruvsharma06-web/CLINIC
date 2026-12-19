import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScroll } from "@demos/ui/SmoothScroll";
import { TopBar } from "@/components/ui/TopBar";
import { StickyBar } from "@/components/ui/StickyBar";
import { Footer } from "@/components/ui/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-display-face",
  display: "swap",
});
const text = Geist({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const accent = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-accent", display: "swap" });

const title = `${site.tagline} | ${site.owner}`;
const description = "Fast, animated websites for clinics, cafés, restaurants, salons, gyms and local brands. Pick a style, get a free preview in 3 days, go live in 7.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.owner}` },
  description,
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: site.brand },
};

export const viewport: Viewport = { themeColor: "#120b2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable} ${accent.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
