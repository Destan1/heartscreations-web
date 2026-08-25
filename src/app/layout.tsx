import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Heart Creations — Handmade Christian Gifts & Crafts",
    template: "%s · Heart Creations",
  },
  description:
    "Handcrafted crosses, Christian clothing, hand-painted shoes, jewellery and custom gifts. Made by hand in South Africa. Custom orders welcome.",
  keywords: [
    "handmade Christian gifts",
    "wooden crosses",
    "Christian clothing South Africa",
    "hand-painted shoes",
    "Christian merch South Africa",
    "custom gifts",
    "Heart Creations",
  ],
  openGraph: {
    title: "Heart Creations — Handmade Christian Gifts & Crafts",
    description:
      "Handcrafted crosses, clothing, shoes and Christian gifts. Made by hand in South Africa.",
    type: "website",
    url: "https://heartscreations.shop",
    siteName: "Heart Creations",
  },
  alternates: {
    canonical: "https://heartscreations.shop",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <CartDrawer />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
