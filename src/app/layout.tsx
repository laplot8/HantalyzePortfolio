import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp";
import { Analytics } from "@/components/analytics/analytics";
import { rootMetadata } from "@/lib/seo/metadata";
import { getOrganizationSchema, getWebSiteSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = rootMetadata;
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#06101F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const rootGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getWebSiteSchema(),
    ],
  };

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeSchema(rootGraphSchema) }}
        />
      </body>
    </html>
  );
}

