import type { Metadata } from "next";
import "./globals.css";
import { EMAIL, PHONE_LINK, SITE_URL, offices } from "./content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alpha Surveillance Services Limited | Aerial Intelligence, Surveillance & Geospatial Solutions",
  description: "Nigerian aerial intelligence company providing UAS surveillance, infrastructure inspection support, geospatial mapping and drone pilot training.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Alpha Surveillance Services Limited",
    description: "Greater visibility. Better intelligence. More confident decisions.",
    images: ["/alpha-logo.jpg"],
    type: "website",
    locale: "en_NG",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Alpha Surveillance Services Limited",
  url: SITE_URL,
  logo: `${SITE_URL}/alpha-logo.jpg`,
  email: EMAIL,
  telephone: PHONE_LINK,
  address: offices.map(o => ({ "@type": "PostalAddress", streetAddress: o.address, addressCountry: "NG" })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}
  </body></html>;
}
