import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieBanner } from "@/components/CookieBanner";
import { SupportBubble } from "@/components/SupportBubble";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display-face", subsets: ["latin"], display: "swap" });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "eSIM Mom: Travel eSIMs for UK Travellers", template: "%s | eSIM Mom" },
  description: "Buy a travel eSIM for 60+ countries from the UK. Instant QR code by email, no app, no roaming charges. Prices in GBP.",
  applicationName: "eSIM Mom",
  openGraph: { type: "website", siteName: "eSIM Mom", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  ...(process.env.SITE_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#3F2A78" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main id="main" className="flex-1">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <SiteFooter />
        <SupportBubble />
        <CookieBanner />
      </body>
    </html>
  );
}
