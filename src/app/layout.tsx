import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SpineRail } from "@/components/spine-rail";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thewestmere.example"),
  title: {
    default: "THE WESTMERE — A More Refined Stay | Lagos, Nigeria",
    template: "%s | THE WESTMERE",
  },
  description:
    "THE WESTMERE is a contemporary luxury hotel in Victoria Island, Lagos. Refined rooms and suites, Ìtàn restaurant, a rooftop pool and considered hospitality. A More Refined Stay.",
  keywords: [
    "luxury hotel Lagos",
    "Victoria Island hotel",
    "THE WESTMERE",
    "Lagos suites",
    "fine dining Lagos",
  ],
  openGraph: {
    type: "website",
    siteName: "THE WESTMERE",
    title: "THE WESTMERE — A More Refined Stay",
    description:
      "A contemporary luxury hotel in Lagos, Nigeria. Rooms, suites, Ìtàn restaurant, wellness and considered hospitality.",
    images: [{ url: "/images/hero-facade.jpg", width: 1536, height: 1024 }],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory focus:label"
        >
          Skip to content
        </a>
        <SpineRail />
        <div className="xl:pl-[72px]">
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
        <div
          aria-hidden
          className="paper pointer-events-none fixed inset-0 z-[120] opacity-[0.05] mix-blend-multiply"
        />
      </body>
    </html>
  );
}
