import type { Metadata, Viewport } from "next";
import { Marcellus, Hanken_Grotesk, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, hotel, developer } from "@/content/site";
import { baseGraph, graph } from "@/lib/schema";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: "500", variable: "--font-poppins", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Hotel Pashupati Chandrapur, Rautahat | Rooms, Restaurant & Hall", template: "%s | Hotel Pashupati" },
  description: "Hotel Pashupati on the Mahendra Highway, Chandrapur, Rautahat: rooms from Rs. 1,000, Nepali restaurant with online order, and Pashupati Hall for weddings. Since 2008.",
  applicationName: hotel.name,
  authors: [{ name: developer.name, url: developer.url }],
  creator: developer.name,
  publisher: hotel.name,
  keywords: ["Hotel Pashupati", "hotel in Chandrapur", "best hotel in Chandrapur Rautahat", "hotel in Rautahat", "restaurant in Chandrapur", "Chapur hotel", "Mahendra Highway hotel", "wedding hall Rautahat", "Surendra Bhattarai"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: hotel.name, locale: "en_US", url: SITE_URL },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon-32x32.png", sizes: "32x32" }, { url: "/favicon-192x192.png", sizes: "192x192" }],
    apple: "/apple-touch-icon.png",
  },
  other: { "geo.region": "NP-P2", "geo.placename": "Chandrapur, Rautahat", "geo.position": `${hotel.geo.lat};${hotel.geo.lng}`, ICBM: `${hotel.geo.lat}, ${hotel.geo.lng}` },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined },
};

export const viewport: Viewport = { themeColor: "#1e2b25", width: "device-width", initialScale: 1 };

// Runs before paint: enables reveal styles, and plays the home intro once per session
// (skipped for reduced motion and slow connections).
const boot = `(function(){var h=document.documentElement;h.classList.add('js');try{var c=navigator.connection;if(location.pathname==='/'&&!sessionStorage.hpIntro&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(c&&(c.saveData||/(^|-)2g$|^3g$/.test(c.effectiveType||'')))){sessionStorage.hpIntro=1;h.classList.add('intro-run')}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={graph(...baseGraph())} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
        <Motion />
      </body>
    </html>
  );
}
