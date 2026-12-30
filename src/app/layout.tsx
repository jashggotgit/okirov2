import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "./fonts/dm-mono-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/dm-mono-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Okiro Coffee Roasters — Specialty Coffee & Japanese-Inspired Brewing",
  description:
    "Okiro Coffee Roasters, Raipur: specialty coffee, roasting and experimental beverages, with Japanese-inspired brewing techniques. 8 AM – 11:30 PM daily.",
  keywords: [
    "Okiro Coffee Roasters",
    "specialty coffee",
    "coffee roasting",
    "Raipur",
    "Japanese-inspired brewing",
  ],
  openGraph: {
    title: "Okiro Coffee Roasters",
    description:
      "Specialty coffee, roasting and experimental beverages, with Japanese-inspired brewing techniques.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
