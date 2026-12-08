import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, hotel, developer } from "@/content/site";
import { baseGraph, graph } from "@/lib/schema";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });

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

export const viewport: Viewport = { themeColor: "#110e0b", width: "device-width", initialScale: 1 };

// Runs before paint: enables reveal styles and shows the preloader once per session.
const boot = `document.documentElement.classList.add('js');try{if(!sessionStorage.hp){sessionStorage.hp=1;document.documentElement.classList.add('first-visit')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={graph(...baseGraph())} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="loader" aria-hidden="true"><div><b><span>Hotel Pashupati</span></b><i /></div></div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
        <Motion />
      </body>
    </html>
  );
}
