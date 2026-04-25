import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Font tanımlamaları
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

// Next.js Metadata (SEO & OpenGraph)
export const metadata: Metadata = {
  title: "CryoGuard Biyoteknoloji | Geleceğin Kriyoprezervasyon Teknolojisi",
  description: "Sıfır Toksisite, %100 Canlılık. CryoGuard'ın Akıllı Protein inovasyonu ile DMSO toksisitesi sorununa son veriyoruz.",
  keywords:["CryoGuard", "Biyoteknoloji", "Kriyoprezervasyon", "DMSO", "Akıllı Protein", "Deep-Tech", "Hücre Dondurma"],
  openGraph: {
    title: "CryoGuard Biyoteknoloji",
    description: "DMSO toksisitesi sorununa karşı %100 canlılık sağlayan Akıllı Protein inovasyonu.",
    type: "website",
    locale: "tr_TR",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}