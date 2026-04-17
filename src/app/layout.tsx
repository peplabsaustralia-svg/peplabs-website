import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

import "./globals.css";

import { Analytics } from "@/components/analytics";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { CartDrawer } from "@/components/cart-drawer";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const headingFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const accentFont = Fraunces({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-accent",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: {
    default: "PepLabs | Research-Grade Peptides, Australia",
    template: "%s | PepLabs",
  },
  description:
    "PepLabs is an Australian supplier of research-grade peptides with ≥99% HPLC verified purity, certificates of analysis, cold-chain dispatch, and Square-secured checkout. For laboratory and research use only.",
  icons: {
    icon: "/peplabs-mark.png",
    shortcut: "/peplabs-mark.png",
    apple: "/peplabs-mark.png",
  },
  openGraph: {
    title: "PepLabs",
    description:
      "Research-grade peptides with verified purity, certificates of analysis, and cold-chain dispatch across Australia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable} ${accentFont.variable}`}>
        <Analytics />
        <VercelAnalytics />
        <CartProvider>
          <div className="relative flex min-h-screen flex-col overflow-hidden">
            <div className="floating-orb orb-one" />
            <div className="floating-orb orb-two" />
            <AnnouncementBanner />
            <Header />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}