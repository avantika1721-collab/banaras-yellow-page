import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Outfit, Tiro_Devanagari_Hindi } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const hindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  title: {
    default: "BANARAS YELLOW PAGE",
    template: "%s · BANARAS YELLOW PAGE",
  },
  description:
    "Search any business in Banaras. The digital yellow pages and city discovery platform of Varanasi, for banarasyellowpage.com and banarasyellowpage.in.",
  openGraph: {
    title: "BANARAS YELLOW PAGE",
    description:
      "Search any business in Banaras. The digital yellow pages and city discovery platform of Varanasi.",
    siteName: "BANARAS YELLOW PAGE",
  },
};

export const viewport: Viewport = {
  themeColor: "#F9CD05",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${hindi.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
