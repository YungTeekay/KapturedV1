import type { Metadata } from "next";
import Script from "next/script";
import "../styles/globals.css";
import { inter, playfair } from "@/lib/fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Kaptured — Photography & Videography Studio",
    template: "%s — Kaptured",
  },
  description:
    "A small studio for events, real estate, matric dances & graduations, and aerial work. Unhurried, considered photography and videography.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {/* HubSpot tracking / embed code (loads after the page is interactive) */}
        <Script
          id="hs-script-loader"
          src="//js-eu1.hs-scripts.com/148852466.js"
          strategy="afterInteractive"
        />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
