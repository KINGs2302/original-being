import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { LiquidGlassFilter } from "@/components/layout/LiquidGlassFilter";
import { getDrop01Products } from "@/lib/shopify/client";

export const metadata: Metadata = {
  title: "ORIGINAL BEING — Drop 01 | December 2026 Collection",
  description:
    "Minimal luxury essentials: heavyweight boxy tees, 480 GSM French terry hoodies, and tailored outerwear. Curated 10-piece December 2026 capsule.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getDrop01Products();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&family=Playfair+Display:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#141414] selection:text-[#FAF9F6]">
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
