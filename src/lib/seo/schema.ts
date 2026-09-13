import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";

const CANONICAL_ROOT = "https://hantalyze.com";

/**
 * Returns Google-compliant Organization structured data with stable @id.
 * Accurately reflects Gujranwala, Punjab, Pakistan without fabricating a physical street address.
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${CANONICAL_ROOT}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: CANONICAL_ROOT,
    logo: {
      "@type": "ImageObject",
      url: `${CANONICAL_ROOT}/brand/logo-light.png`,
      caption: "Hantalyze — Software and Digital Solutions Studio",
    },
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gujranwala",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
    knowsAbout: [
      "Software Engineering",
      "Web Development",
      "Mobile App Development",
      "Custom Business Software",
      "Point of Sale Systems",
      "AI & Automation",
      "Digital Solutions",
    ],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.x,
      siteConfig.social.github,
    ],
  };
}

/**
 * Returns WebSite structured data with stable @id linked to the Organization publisher.
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${CANONICAL_ROOT}/#website`,
    name: siteConfig.name,
    alternateName: [
      "Hantalyze Software",
      "Hantalyze Software Solutions",
      "Hantalyze Studio",
    ],
    url: `${CANONICAL_ROOT}/`,
    description: siteConfig.description,
    publisher: {
      "@id": `${CANONICAL_ROOT}/#organization`,
    },
    inLanguage: "en-US",
  };
}

/**
 * Returns BreadcrumbList structured data for a given page hierarchy.
 */
export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CANONICAL_ROOT}/`,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.name,
        item: `${CANONICAL_ROOT}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
      })),
    ],
  };
}

/**
 * Returns structured Service entities for the services hub (/services).
 */
export function getServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${CANONICAL_ROOT}/services#${service.slug}`,
        provider: {
          "@id": `${CANONICAL_ROOT}/#organization`,
        },
        areaServed: [
          { "@type": "Country", name: "Pakistan" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.title,
          itemListElement: service.capabilities.map((cap) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: cap,
            },
          })),
        },
      },
    })),
  };
}

/**
 * Returns ItemList structured data for the Work showcase (/work).
 */
export function getWorkItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected Hantalyze Software Projects & Case Studies",
    description:
      "A portfolio of software systems built by Hantalyze across mobile commerce, pharmacy dispensary management, offline-first retail POS, finance platforms, and housing society management.",
    itemListElement: projects.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: project.title,
      description: project.summary,
      url: `${CANONICAL_ROOT}/work#${project.slug}`,
    })),
  };
}

/**
 * Helper to safely serialize structured data objects to JSON script tags without XSS vulnerabilities.
 */
export function serializeSchema(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
