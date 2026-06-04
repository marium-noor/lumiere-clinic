import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BotpressChat } from "@/components/layout/BotpressChat";
import { CLINIC } from "@/lib/constants";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${CLINIC.name} | Premium Aesthetic Clinic in Chicago`,
    template: `%s | ${CLINIC.shortName}`,
  },
  description: CLINIC.description,
  keywords: [
    "aesthetic clinic Chicago",
    "medical spa",
    "HydraFacial",
    "Botox",
    "skincare",
    "microneedling",
    "Lumière",
  ],
  openGraph: {
    title: CLINIC.name,
    description: CLINIC.description,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BotpressChat />
      </body>
    </html>
  );
}
