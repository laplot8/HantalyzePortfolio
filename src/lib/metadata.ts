import { siteConfig } from "@/config/site";

export function constructMetadata({
  title,
  description = siteConfig.description,
  image = "/brand/og-image.png",
  path = "",
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  noIndex?: boolean;
} = {}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.meta.defaultTitle;
  const canonicalUrl = `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`.replace(/\/$/, "") || siteConfig.url;

  return {
    title: pageTitle,
    description,
    keywords: siteConfig.meta.keywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description,
      type: "website",
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
      creator: "@hantalyze",
    },
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [{ url: "/favicon.svg" }],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
      },
    },
  };
}

