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

const SITE_URL = "https://www.yashjeet.space";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Yashjeet Singh — Senior AI Engineer | AromaPure AI, CommerceOS, RAG & GCP",
    template: "%s | Yashjeet Singh — Senior AI Engineer",
  },
  description:
    "Yashjeet Singh — Senior AI Engineer & Assistant Manager (3+ years). Built AromaPureAir Admin & Client App ($2K to ₹3 Cr/month revenue for EY, Google, PwC, Optum), CommerceOS (4M+ reqs/week, Unicommerce sync), and MailInsider RAG.",
  keywords: [
    "Yashjeet Singh",
    "Senior AI Engineer",
    "AI Engineer",
    "Software Engineer",
    "AromaPure",
    "AromaPureAir",
    "AromaPure AI",
    "CommerceOS",
    "MailInsider RAG",
    "RAG Engineer",
    "LLM Fine-tuning",
    "Vector Databases",
    "Data Modeling",
    "Data Integration",
    "Data Cleaning",
    "GCP Backend Engineer",
    "FastAPI",
    "Python",
    "Hire AI Engineer India",
  ],
  authors: [{ name: "Yashjeet Singh", url: SITE_URL }],
  creator: "Yashjeet Singh",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Yashjeet Singh — Senior AI Engineer | AromaPure AI & CommerceOS",
    description:
      "Senior AI Engineer & Assistant Manager · Built AromaPureAir ($2K to ₹3 Cr/mo), CommerceOS (4M+ reqs/wk), and MailInsider RAG.",
    url: SITE_URL,
    type: "website",
    siteName: "Yashjeet Singh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yashjeet Singh — Senior AI Engineer | AromaPure AI & CommerceOS",
    description:
      "Senior AI Engineer · RAG, LLM Fine-tuning, Vector DBs, GCP, AromaPureAir & CommerceOS.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yashjeet Singh",
  url: SITE_URL,
  image: `${SITE_URL}/yashjeet.png`,
  jobTitle: "Senior AI Engineer & Assistant Manager",
  worksFor: {
    "@type": "Organization",
    name: "AVA International",
  },
  sameAs: [
    "https://linkedin.com/in/yashjeet-singh",
    "https://github.com/yj004",
    "https://mailinsider.yashjeet.space",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "RAG (Retrieval-Augmented Generation)",
    "LLM Fine-tuning",
    "Vector Databases",
    "Data Modeling",
    "Data Integration",
    "Data Cleaning",
    "Google Cloud Platform",
    "FastAPI",
    "Python",
    "AromaPureAir",
    "CommerceOS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased bg-white text-[#202124] font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GlobalShortcuts />
        {children}
        <RagChatbot />
        <Analytics />
      </body>
    </html>
  );
}
