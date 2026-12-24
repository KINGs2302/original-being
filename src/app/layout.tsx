import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_DESCRIPTION, SITE_EMAIL, SITE_INDEXABLE, SITE_NAME, SITE_URL } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { LiquidGlassFilter } from "@/components/layout/LiquidGlassFilter";
import { getDrop01Products } from "@/lib/shopify/client";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ORIGINAL BEING — Heavyweight Hoodies & Original Designs",
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: SITE_INDEXABLE
    ? { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": `${SITE_URL}/#store`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/original-being-logo.jpg`,
      email: SITE_EMAIL,
      areaServed: "IN",
    },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, publisher: { "@id": `${SITE_URL}/#store` } },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getDrop01Products();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("ob-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&family=Playfair+Display:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-ink selection:text-canvas">
        <JsonLd data={ORGANIZATION_LD} />
        <LiquidGlassFilter />
        <CartProvider>
          <Navbar products={products} />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
