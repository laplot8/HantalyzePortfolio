import type { MetadataRoute } from "next";

const CANONICAL_ROOT = "https://hantalyze.com";
const LAST_MODIFIED = new Date("2026-09-13T12:00:00.000Z");

interface SitemapEntry {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}

const entries: SitemapEntry[] = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/work", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map((entry) => ({
    url: `${CANONICAL_ROOT}${entry.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}

