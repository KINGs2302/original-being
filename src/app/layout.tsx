import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { LiquidGlassFilter } from "@/components/layout/LiquidGlassFilter";
import { getDrop01Products } from "@/lib/shopify/client";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains",
});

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
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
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
