import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Evelyn Sterling — Fine Arts & Interior Architecture Portfolio",
  description: "Curated interior compositions blending organic Japandi elegance with fine art philosophies. Specializing in Kitchens, Bathrooms, Apartments, and Bedrooms.",
  metadataBase: new URL("https://evelynsterling.com"),
  openGraph: {
    title: "Evelyn Sterling — Fine Arts & Architectural Interiors",
    description: "Curated interior compositions blending organic Japandi elegance with fine art philosophies. Specializing in Kitchens, Bathrooms, Apartments, and Bedrooms.",
    type: "website",
    locale: "en_US",
    siteName: "Evelyn Sterling Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evelyn Sterling — Fine Arts & Architectural Interiors",
    description: "Curated interior compositions blending organic Japandi elegance with fine art philosophies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-alabaster text-espresso font-sans selection:bg-rose/30 selection:text-espresso">
        <Navbar />
        <main className="flex-1 flex flex-col pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
