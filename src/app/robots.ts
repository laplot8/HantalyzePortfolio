import type { MetadataRoute } from "next";

const CANONICAL_ROOT = "https://hantalyze.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${CANONICAL_ROOT}/sitemap.xml`,
    host: CANONICAL_ROOT,
  };
}

