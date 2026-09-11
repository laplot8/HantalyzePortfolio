import { ServiceItem } from "@/types/service";

export const servicesData: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription:
      "Modern, fast, and scalable web applications engineered to solve complex business workflow challenges.",
    description:
      "We design and build production-grade web systems, customer platforms, and portals using modern frontend and backend architectures.",
    iconName: "Globe",
    featured: true,
    capabilities: [
      {
        title: "Full-Stack Web Applications",
        description: "Custom web software tailored to your specific business operations.",
      },
      {
        title: "High-Performance Frontends",
        description: "Responsive, fast interfaces using React, Next.js, and TypeScript.",
      },
      {
        title: "REST & GraphQL API Integration",
        description: "Seamless connections between your web app, database, and 3rd party services.",
      },
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "REST APIs"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Cross-platform mobile applications for iOS and Android built for reliability and fluid user experiences.",
    description:
      "Native-feel mobile apps crafted to deliver real value to users while maintaining a single performant codebase.",
    iconName: "Smartphone",
    featured: true,
    capabilities: [
      {
        title: "Cross-Platform Engineering",
        description: "Efficient mobile app development targeting iOS and Android simultaneously.",
      },
      {
        title: "Offline Sync & Local Storage",
        description: "Resilient mobile workflows that function reliably regardless of network connectivity.",
      },
      {
        title: "Push Notifications & Analytics",
        description: "Engage users and track key product interactions with native device features.",
      },
    ],
    technologies: ["React Native", "TypeScript", "REST APIs", "Node.js"],
  },
  {
    slug: "custom-software",
    title: "Custom Business Software",
    shortDescription:
      "Tailored internal tools, ERP modules, and workflow automation built around your specific operations.",
    description:
      "Eliminate manual spreadsheets and fragmented software with unified tools built specifically for how your business works.",
    iconName: "Cpu",
    featured: true,
    capabilities: [
      {
        title: "Workflow Automation & Portals",
        description: "Streamline team operational tasks and internal approval processes.",
      },
      {
        title: "Database Architecture & Optimization",
        description: "Secure, structured data models with SQL or MongoDB integrations.",
      },
      {
        title: "System Integration & Migration",
        description: "Connect legacy databases and cloud systems into a coherent architecture.",
      },
    ],
    technologies: ["TypeScript", "Node.js", "Express", "MongoDB", "SQL", "REST APIs"],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    shortDescription:
      "Practical LLM integrations, intelligent bots, and automated pipelines that save operational hours.",
    description:
      "Leverage artificial intelligence to automate repetitive tasks, improve response speeds, and extract value from company data.",
    iconName: "Bot",
    featured: true,
    capabilities: [
      {
        title: "Custom AI Assistant & Chatbots",
        description: "Context-aware AI helpers integrated into your internal channels or website.",
      },
      {
        title: "Automated Data Processing",
        description: "Extract, analyze, and structure unstructured data automatically.",
      },
      {
        title: "API-driven LLM Integration",
        description: "Seamless integration of OpenAI, Claude, or open-source LLM endpoints.",
      },
    ],
    technologies: ["TypeScript", "Python", "REST APIs", "LLM Integrations", "Node.js"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    shortDescription:
      "Technical SEO, conversion optimization, and strategic digital campaigns that drive qualified business leads.",
    description:
      "Data-driven growth strategies that bridge modern technical SEO with performance marketing to expand market reach.",
    iconName: "TrendingUp",
    featured: true,
    capabilities: [
      {
        title: "Technical SEO & Performance",
        description: "Optimize web architecture for maximum search engine indexability and speed.",
      },
      {
        title: "Conversion Rate Optimization",
        description: "Turn casual website visitors into qualified business inquiries.",
      },
      {
        title: "Strategic Growth Campaigns",
        description: "Targeted digital marketing structured around measurable business outcomes.",
      },
    ],
    technologies: ["Technical SEO", "Analytics", "Performance Tuning", "Conversion Optimization"],
  },
];
