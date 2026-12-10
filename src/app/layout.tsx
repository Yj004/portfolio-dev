import { Outfit, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { GlobalShortcuts } from "@/components/GlobalShortcuts";
import { RagChatbot } from "@/components/RagChatbot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yashjeet Singh — Portfolio Search",
  description:
    "Search Yashjeet Singh's portfolio — Senior AI Engineer specializing in GCP, backend systems, and GenAI/LLM integration.",
  keywords: [
    "AI Engineer",
    "Senior AI Engineer",
    "GCP",
    "Backend",
    "GenAI",
    "LLM",
    "FastAPI",
    "Python",
    "Yashjeet Singh",
  ],
  authors: [{ name: "Yashjeet Singh" }],
  openGraph: {
    title: "Yashjeet Singh — Senior AI Engineer",
    description:
      "GCP & Backend Systems · GenAI / LLM Integration · 1M+ events/day",
    type: "website",
    siteName: "Yashjeet Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yashjeet Singh — Senior AI Engineer",
    description: "GCP · Backend · GenAI · Search my portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased bg-white text-[#202124] font-sans">
        <GlobalShortcuts />
        {children}
        <RagChatbot />
        <Analytics />
      </body>
    </html>
  );
}
