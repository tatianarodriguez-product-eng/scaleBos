import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { Tracking } from "@/components/tracking/Tracking";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const ensureStatic = "navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScaleBos | AI-powered operating system for coaching businesses",
  description:
    "I install a done-for-you, AI-powered operating system in 4 weeks, so fitness, nutrition, and health coaches can scale past €100k/mo while working less.",
  metadataBase: new URL(SITE_URL),
  // The preview card when someone pastes the link (WhatsApp, Instagram DMs, LinkedIn).
  // Title and description come from each page; the picture is app/opengraph-image.jpg
  openGraph: { siteName: "ScaleBos", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" id="top" className={`${inter.variable} ${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd />
        {children}
        <CookieBanner />
        <Tracking />
      </body>
    </html>
  );
}
