export type Service = {
  slug: string;
  number: string;
  title: string;
  intro: string;
  description: string;
  capabilities: string[];
  technologies: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Web Development",
    intro: "Fast, purposeful web platforms built around real business workflows.",
    description:
      "From premium marketing sites to authenticated dashboards and operational portals, we design the interface, data flow, and backend as one coherent product.",
    capabilities: ["Marketing & company websites", "Full-stack web applications", "Admin portals & dashboards", "API and third-party integrations"],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    slug: "mobile-app-development",
    number: "02",
    title: "Mobile App Development",
    intro: "Cross-platform mobile products with native-feeling interaction and reliable engineering.",
    description:
      "We build React Native applications that account for authentication, offline behavior, push notifications, data synchronization, device capabilities, and release packaging from the start.",
    capabilities: ["React Native apps", "Offline-first flows", "Push notifications", "Android release packaging"],
    technologies: ["React Native", "TypeScript", "Firebase", "REST APIs", "Node.js"],
  },
  {
    slug: "custom-software",
    number: "03",
    title: "Custom Business Software",
    intro: "Software shaped around the way your business actually operates.",
    description:
      "We replace fragmented spreadsheets, repetitive manual steps, and disconnected tools with focused internal systems, databases, and workflow automation.",
    capabilities: ["POS & inventory systems", "Operational dashboards", "Role-based portals", "Database architecture"],
    technologies: ["Node.js", "Express", "MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    slug: "ai-automation",
    number: "04",
    title: "AI & Automation",
    intro: "Practical AI integrations designed to remove repetitive work, not add novelty.",
    description:
      "We connect modern language models and automation workflows to business systems where they can reduce response time, structure information, and support teams.",
    capabilities: ["AI assistants", "LLM API integrations", "Workflow automation", "Structured data extraction"],
    technologies: ["OpenAI-compatible APIs", "Claude", "Python", "Node.js", "REST APIs"],
  },
  {
    slug: "digital-marketing",
    number: "05",
    title: "Digital Growth",
    intro: "Technical foundations and focused digital execution that help strong products get discovered.",
    description:
      "We support the website with technical SEO, performance work, conversion-focused content structure, and measurable digital growth foundations.",
    capabilities: ["Technical SEO", "On-page SEO", "Performance optimization", "Conversion-focused site structure"],
    technologies: ["Search Console", "Analytics", "Core Web Vitals", "Structured Data"],
  },
];
