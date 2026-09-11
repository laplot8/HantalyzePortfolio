import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projectsData } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const currentDate = new Date().toISOString();

  // Core static pages
  const routes = [
    "",
    "/services",
    "/services/web-development",
    "/services/mobile-app-development",
    "/services/custom-software",
    "/services/ai-automation",
    "/services/digital-marketing",
    "/work",
    "/about",
    "/process",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.8 : 0.7,
  }));

  // Add only verified public projects (excluding development placeholders)
  const verifiedProjects = projectsData.filter((p) => !p.isDevelopmentPlaceholder);

  const projectEntries: MetadataRoute.Sitemap = verifiedProjects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...projectEntries];
}
