import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Consent from "@/components/Consent";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Software Development and Technical Training`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#0e1523" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {site.announcement && <div className="announce" role="status">{site.announcement}</div>}
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, slogan: site.brandLine.replace(/\.$/, ""), url: site.url, logo: `${site.url}/brand/emblem.png`, sameAs: site.social.map(([, href]) => href) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {site.gaId && <Consent gaId={site.gaId} />}
      </body>
    </html>
  );
}
