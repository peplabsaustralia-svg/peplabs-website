import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Manrope } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";

import "./globals.css";

import { Analytics } from "@/components/analytics";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { CartDrawer } from "@/components/cart-drawer";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
});

const accentFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: {
    default: "CardSurvive | Ultimate Protection for Your Graded Cards",
    template: "%s | CardSurvive",
  },
  description:
    "Minimal premium storefront for CardSurvive slab protectors with AUD pricing, animation-rich product storytelling, and Stripe-ready checkout.",
  icons: {
    icon: "/cardsurvive-shield.png",
    shortcut: "/cardsurvive-shield.png",
    apple: "/cardsurvive-shield.png",
  },
  openGraph: {
    title: "CardSurvive",
    description:
      "Premium slab protection built for collectors who care about safety, clarity, and display quality.",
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