const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hantalyze.com";

export const siteConfig = {
  name: "Hantalyze",
  tagline: "Build. Automate. Analyze. Grow.",
  description:
    "Hantalyze helps businesses build, automate, and grow through modern software, AI, and digital solutions.",
  url: siteUrl,
  email: "hantalyze@gmail.com",
  phone: "+92 322 6018180",
  location: "Remote-first • Pakistan & International",
  social: {
    github: "https://github.com/hantalyze",
    linkedin: "https://linkedin.com/company/hantalyze",
    twitter: "https://twitter.com/hantalyze",
  },
  meta: {
    defaultTitle: "Hantalyze | Software, Mobile Apps, AI & Digital Solutions",
    titleTemplate: "%s | Hantalyze",
    keywords: [
      "Software Development Company",
      "Web Application Engineering",
      "Mobile App Development",
      "Custom Business Software",
      "AI & Automation Solutions",
      "Digital Marketing Solutions",
      "Software House Pakistan",
      "Remote Software Development",
    ],
  },
};

export type SiteConfig = typeof siteConfig;
