import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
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
  title: "Luscious | Exquisite Asian Cuisine",
  description: "Experience the perfect blend of traditional recipes and modern culinary artistry. Every dish tells a story of flavors, culture, and passion.",
  keywords: ["asian cuisine", "restaurant", "fine dining", "dumplings", "food"],
  openGraph: {
    title: "Luscious | Exquisite Asian Cuisine",
    description: "Experience the perfect blend of traditional recipes and modern culinary artistry.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
