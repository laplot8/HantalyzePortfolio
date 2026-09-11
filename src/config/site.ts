const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hantalyze.com";

export const siteConfig = {
  name: "Hantalyze",
  legalName: "Hantalyze Software Solutions",
  tagline: "Build. Automate. Analyze. Grow.",
  description:
    "Hantalyze is a software and digital solutions company specializing in full-stack web platforms, mobile apps, custom business systems, and AI automation.",
  url: siteUrl,
  email: "hantalyze@gmail.com",
  phone: "+92 322 6018180",
  address: {
    city: "Gujranwala",
    region: "Punjab",
    country: "Pakistan",
    postalCode: "52250",
  },
  location: "Pakistan & Worldwide • Gujranwala & Remote",
  social: {
    github: "https://github.com/hantalyze",
    linkedin: "https://linkedin.com/company/hantalyze",
    twitter: "https://twitter.com/hantalyze",
  },
  meta: {
    defaultTitle: "Hantalyze | Software, Web & Mobile App Development Company Pakistan",
    titleTemplate: "%s | Hantalyze",
    keywords: [
      "Hantalyze",
      "software development company Pakistan",
      "software company Pakistan",
      "web development company Pakistan",
      "mobile app development company Pakistan",
      "custom software development",
      "web development services",
      "mobile application development",
      "digital solutions",
      "software company Gujranwala",
      "full stack engineering",
      "enterprise AI automation",
    ],
  },
};

export type SiteConfig = typeof siteConfig;
