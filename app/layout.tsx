import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Intro, preludeScript } from "@/components/intro";
import { QuickContact } from "@/components/quick-contact";
import { RentalsFooter, rentalsHello } from "@/components/rentals";
import { RevealObserver } from "@/components/reveal";
import { Chrome } from "@/components/site-chrome";
import { media } from "@/content/media";
import { eventGroups } from "@/content/services";
import { site, weddingsHello, whatsappHref } from "@/content/site";
import { getNav, getServices } from "@/lib/cms";
import "./globals.css";

// Editorial pairing (owner's brief, December 2026): Cormorant Garamond for display, with its true italic; Manrope for text.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Grandlia Events · Extraordinary Events, Exceptional Experiences",
    template: "%s · Grandlia Events",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Only what the navigation shows is sent to the (client) header, not the whole content library.
  const [allServices, nav] = await Promise.all([getServices(), getNav()]);
  const services = allServices.map(({ slug, title, tagline, group }) => ({ slug, title, tagline, group }));
  return (
    // suppressHydrationWarning: the pre-paint script adds data-motion / data-intro to <html> before React hydrates.
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preludeScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <Intro />
        <RevealObserver />
        {/* One header for the three divisions (Events, Weddings, Rentals): it reads the path to pick its links and palette. */}
        <Header
          nav={nav}
          services={services}
          groups={eventGroups}
          menuFeature={media.menuFeature}
          servicesFeature={media.venueTransformation}
          divisionMedia={{ weddings: media.receptionFloralCeiling, rentals: media.privateCandelabra }}
        />
        <main id="main" className="flex-1">
          {/* Route changes cross-fade with a gentle rise (Chromium/Safari; instant elsewhere). */}
          <ViewTransition default="none" update="page">
            {children}
          </ViewTransition>
        </main>
        <Chrome events={<Footer />} rentals={<RentalsFooter />} />
        {/* Persistent WhatsApp contact (proposal: WhatsApp on every page); the one floating action. Plan Your Event lives in the hero and the closing band. */}
        <Chrome
          events={<QuickContact href={whatsappHref()} />}
          weddings={<QuickContact href={whatsappHref(weddingsHello)} />}
          rentals={<QuickContact href={whatsappHref(rentalsHello)} />}
        />
      </body>
    </html>
  );
}
