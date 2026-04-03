import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import TGHCHeader from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "TGHC Clinic | Whole-Person Health",
  description: "Transformative health coaching focusing on root-cause reversal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body 
        className="min-h-full flex flex-col"
        style={{ fontFamily: "var(--font-dm-sans)", color: "#0a1f0a", backgroundColor: "#ffffff" }}
      >
        <TGHCHeader/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
