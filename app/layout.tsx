import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Enquire, JsonLd } from "@/components/Shared";
import { config, siteUrl, WHATSAPP_NUMBER } from "@/data/config";
import { copy } from "@/data/content";
import "./globals.css";

const serif = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-300-normal.woff2",
      weight: "300",
    },
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2",
      weight: "500",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: copy.brand, template: "%s | " + copy.brand },
  description: copy.seo.description,
  applicationName: copy.brand,
  appleWebApp: {
    capable: true,
    title: copy.brand,
    statusBarStyle: "black-translucent",
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};
export const viewport: Viewport = {
  themeColor: "#10100f",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={config.language}
      dir={config.direction}
      data-scroll-behavior="smooth"
      className={serif.variable + " " + sans.variable}
    >
      <body>
        <a className="skip" href="#main">
          {copy.a11y.skip}
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="floating-wa">
          <Enquire className="float-button" />
        </div>
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "JewelryStore",
            "@id": siteUrl + "/#business",
            name: copy.brand,
            url: siteUrl,
            image: siteUrl + "/images/social.jpg",
            address: {
              "@type": "PostalAddress",
              addressCountry: "AE",
              ...(config.address && { streetAddress: config.address }),
            },
            areaServed: "AE",
            sameAs: [config.instagram],
            ...(config.email && { email: config.email }),
            ...(/^\d+$/.test(WHATSAPP_NUMBER) && {
              telephone: "+" + WHATSAPP_NUMBER,
            }),
          }}
        />
      </body>
    </html>
  );
}
