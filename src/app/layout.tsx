import type { Metadata } from "next";
import { Montserrat, Lora, Dancing_Script } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Resolves every relative URL in child metadata (canonical, OG, Twitter)
  // against the real domain instead of the deployment's own hostname, so Vercel
  // preview URLs never advertise themselves as canonical.
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/logo-rounded.png",
    apple: "/logo-rounded.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${lora.variable} ${dancingScript.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
