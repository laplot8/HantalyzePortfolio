import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface PageMetadataProps {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

const CANONICAL_ROOT = "https://hantalyze.com";

/**
 * Normalizes an internal path into an absolute canonical URL on https://hantalyze.com.
 * Automatically removes trailing slashes (except for root) and strips query parameters.
 */
export function getCanonicalUrl(path = ""): string {
  const cleanPath = path.split("?")[0].split("#")[0];
  if (!cleanPath || cleanPath === "/") {
    return `${CANONICAL_ROOT}/`;
  }
  const normalized = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
  return `${CANONICAL_ROOT}${normalized}`;
}

/**
 * Builds standard Open Graph & Twitter metadata targeting Google Search and social crawlers.
 */
export function createPageMetadata({
  title,
  description = siteConfig.description,
  path = "",
  noIndex = false,
}: PageMetadataProps = {}): Metadata {
  const canonical = getCanonicalUrl(path);
  const isHome = !path || path === "/";
  
  // Natural commercial titles without repetitive brand stuffing
  const pageTitle = title || (isHome ? "Software Development Company in Pakistan | Hantalyze" : siteConfig.name);
  const hasBrandSuffix = pageTitle.endsWith(`| ${siteConfig.name}`) || pageTitle.endsWith(`— ${siteConfig.name}`);
  const resolvedTitle = isHome || hasBrandSuffix ? { absolute: pageTitle } : pageTitle;
  const ogTitle = hasBrandSuffix ? pageTitle : `${pageTitle} | ${siteConfig.name}`;

  return {
    title: resolvedTitle,
    description,
    authors: [{ name: siteConfig.name, url: CANONICAL_ROOT }],
    creator: siteConfig.name,
    publisher: siteConfig.legalName,
    category: "technology",
    metadataBase: new URL(CANONICAL_ROOT),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.name,
      title: ogTitle,
      description,
      locale: "en_US",
      images: [
        {
          url: `${CANONICAL_ROOT}/brand/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Hantalyze — Software & Digital Solutions",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [`${CANONICAL_ROOT}/brand/og-image.png`],
      creator: "@hantalyze",
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/brand/app-icon.png", sizes: "512x512", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
  };
}

/**
 * Root layout metadata definition providing defaults and template patterns.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(CANONICAL_ROOT),
  title: {
    default: "Software Development Company in Pakistan | Hantalyze",
    template: "%s | Hantalyze",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: CANONICAL_ROOT }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  category: "technology",
  alternates: {
    canonical: `${CANONICAL_ROOT}/`,
  },
  openGraph: {
    type: "website",
    url: `${CANONICAL_ROOT}/`,
    siteName: siteConfig.name,
    title: "Hantalyze — Software, Mobile Apps & Digital Solutions",
    description: siteConfig.description,
    locale: "en_US",
    images: [
      {
        url: `${CANONICAL_ROOT}/brand/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Hantalyze — Software & Digital Solutions",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hantalyze — Software, Mobile Apps & Digital Solutions",
    description: siteConfig.description,
    images: [`${CANONICAL_ROOT}/brand/og-image.png`],
    creator: "@hantalyze",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/brand/app-icon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};
