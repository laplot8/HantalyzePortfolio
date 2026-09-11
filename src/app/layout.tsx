import React from "react";
import "@/app/globals.css";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { constructMetadata } from "@/lib/metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@/components/analytics/analytics";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/json-ld";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata = constructMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sansFont.className} ${sansFont.variable} ${monoFont.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-primary-text selection:bg-blue-100 selection:text-blue-950">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
