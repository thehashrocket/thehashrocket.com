import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { spaceGrotesk, inter, jetbrainsMono } from "@/lib/fonts";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SceneProvider } from "@/components/layout/SceneProvider";
import { SiteAnalytics } from "@/components/layout/SiteAnalytics";
import { PersonJsonLd, WebSiteJsonLd } from "@/components/layout/JsonLd";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Jason Shultz",
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL("https://www.jasonshultz.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Jason Shultz",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <PersonJsonLd />
        <WebSiteJsonLd />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <SceneProvider>
          <main id="main" role="main">
            {children}
          </main>
        </SceneProvider>
        <Footer />
        <SiteAnalytics />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
