import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sola Flowers — Luxury Floral Artistry, Los Angeles",
  description:
    "Sola Flowers crafts bespoke luxury floral arrangements for weddings, events, and everyday beauty. Premium blooms, artful design, and emotional storytelling — born in Los Angeles.",
  keywords: [
    "luxury flowers",
    "Los Angeles florist",
    "wedding flowers",
    "floral arrangements",
    "bespoke bouquets",
    "sola flowers",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-cream antialiased">{children}</body>
    </html>
  );
}
