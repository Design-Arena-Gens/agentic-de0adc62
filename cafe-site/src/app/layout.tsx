import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunrise Roastery | Immersive Cafe Experience",
  description:
    "Sunrise Roastery is a design-led cafe offering cinematic coffee experiences, sensory lighting, and signature drinks crafted from single-origin beans.",
  openGraph: {
    title: "Sunrise Roastery | Immersive Cafe Experience",
    description:
      "Explore signature drinks, immersive ambiance, and weekly tastings at Sunrise Roastery in downtown Portland.",
    url: "https://agentic-de0adc62.vercel.app",
    siteName: "Sunrise Roastery",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunrise Roastery | Immersive Cafe Experience",
    description:
      "A cinematic cafe in Portland featuring signature drinks, sensory design, and weekend tastings.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#f9f4ff] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
