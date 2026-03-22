import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SCA Strong — Nona Tobin for SCA Board 2026",
    template: "%s | SCA Strong",
  },
  description:
    "AI Grandma Nona's strategy to make Sun City Anthem the premier HOA in the Nation. Vote Nona Tobin for SCA Board 2026.",
  keywords: [
    "Sun City Anthem",
    "SCA Board",
    "Nona Tobin",
    "HOA",
    "Henderson Nevada",
    "2026 election",
  ],
  openGraph: {
    title: "SCA Strong — Nona Tobin for SCA Board 2026",
    description:
      "AI Grandma Nona's strategy to make Sun City Anthem the premier HOA in the Nation.",
    url: "https://scastrong.com",
    siteName: "SCA Strong",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
