export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  year: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  details: string[];
  technologies: string[];
  liveUrl?: string;
  source: "portfolio" | "existing-site";
};

export const projects: Project[] = [
  {
    slug: "smartmart",
    number: "01",
    title: "SmartMart — Multi-Vendor Commerce App",
    shortTitle: "SmartMart",
    year: "2026",
    category: "Mobile · E-commerce",
    summary:
      "A production-signed Android marketplace built with bare React Native, a Node/Express API, MongoDB, multi-role access, automated tests, and release CI/CD.",
    problem:
      "A realistic marketplace has to coordinate customer, seller, and admin workflows while protecting inventory, authentication, coupon redemption, media uploads, and checkout state.",
    solution:
      "SmartMart was engineered as an end-to-end mobile and backend system with unified role-based access, JWT/refresh auth, Google OAuth, email OTP, product variants, push notifications, and automated test coverage.",
    details: [
      "Customer, seller, and admin roles in one account system",
      "76 backend tests plus 34 frontend tests",
      "Production-signed Android APK pipeline",
      "Atomic stock and coupon safeguards",
    ],
    technologies: ["React Native 0.86", "TypeScript", "Node.js 22", "Express", "MongoDB", "Zod", "Jest"],
    liveUrl: "https://tinyurl.com/smartmartv1",
    source: "portfolio",
  },
  {
    slug: "pharmacy-pos",
    number: "02",
    title: "Pharmacy POS — Counter & Inventory System",
    shortTitle: "Pharmacy POS",
    year: "2026",
    category: "Custom Software · Healthcare Retail",
    summary:
      "A dedicated dispensary management system engineered for rapid medicine billing, batch-level expiry control, inventory audits, and sales reporting.",
    problem:
      "High-turnover dispensary counters require sub-second product lookups and receipting while enforcing strict batch tracking and expiry visibility to prevent dispensing expired medications.",
    solution:
      "An operational dispensary system combining a rapid keyboard-friendly POS terminal, batch-specific stock tracking, expiry threshold alerts, inventory audits, and daily sales summaries.",
    details: [
      "Fast checkout counter dispensing workflow",
      "Batch-specific medicine inventory & stock tracking",
      "Expiry threshold alerts & shelf-life monitoring",
      "Daily sales reconciliation and stock movement reports",
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "Express", "MongoDB"],
    source: "portfolio",
  },
  {
    slug: "dukanlo",
    number: "03",
    title: "Dukanlo — Offline-First Retail POS",
    shortTitle: "Dukanlo",
    year: "2026",
    category: "Mobile · Retail Software",
    summary:
      "An offline-first point-of-sale system for retail and wholesale counters with direct Bluetooth ESC/POS thermal printing and customer credit tracking.",
    problem:
      "Busy retail counters need billing to stay usable when connectivity is unreliable, while thermal printing and customer credit records must remain quick enough for daily store operations.",
    solution:
      "The product combines a React Native counter workflow, local-first transaction storage, Bluetooth thermal printing, customer credit records, and background synchronization into one focused retail tool.",
    details: [
      "Offline-first local transaction workflow",
      "Direct Bluetooth ESC/POS thermal printing",
      "Customer credit / Udhar ledger",
      "Role-aware owner and cashier operations",
    ],
    technologies: ["React Native", "TypeScript", "SQLite", "Bluetooth ESC/POS", "Node.js"],
    source: "existing-site",
  },
  {
    slug: "spendexa",
    number: "04",
    title: "Spendexa — Personal Finance Platform",
    shortTitle: "Spendexa",
    year: "2026",
    category: "Web · Fintech",
    summary:
      "A full-stack personal finance platform that brings transactions, budgets, investment tracking, and downloadable financial records into one workspace.",
    problem:
      "Personal financial data often lives across disconnected bank records, spreadsheets, local market holdings, and crypto tools, making a current financial picture difficult to maintain.",
    solution:
      "Spendexa centralizes transactions and assets, combines PSX and cryptocurrency market data, tracks budget thresholds, and generates financial exports from a relational backend.",
    details: [
      "PSX and cryptocurrency market data integration",
      "Multi-currency asset and transaction tracking",
      "Budget threshold monitoring",
      "PDF and Excel statement generation",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    liveUrl: "https://spendexa-web.vercel.app",
    source: "existing-site",
  },
  {
    slug: "estatesync",
    number: "05",
    title: "EstateSync — Housing Society Management",
    shortTitle: "EstateSync",
    year: "2025",
    category: "Custom Software · Real Estate",
    summary:
      "A housing society management system for plot records, resident data, maintenance billing, role-based access, and database-level audit history.",
    problem:
      "Paper-based property records and disconnected spreadsheets make ownership changes, recurring charges, plot availability, and financial history difficult to audit reliably.",
    solution:
      "EstateSync uses a normalized MySQL data model, role-specific portals, automated maintenance billing, and SQL-trigger audit records to keep operational data structured and traceable.",
    details: [
      "3NF relational database architecture",
      "Plot and resident management",
      "Recurring maintenance billing",
      "Database-level audit logging",
    ],
    technologies: ["Python", "Flask", "MySQL", "SQL Triggers", "Jinja2"],
    source: "existing-site",
  },
  {
    slug: "aps-school-college",
    number: "06",
    title: "APS School & College Kharian — Web Portal",
    shortTitle: "APS School & College",
    year: "2026",
    category: "Web · Education",
    summary:
      "An eight-page responsive institutional website with an authenticated admin portal, live news ticker, and campus-focused content experiences.",
    problem:
      "The institution needed a modern web presence that could present information clearly across devices while allowing authorized staff to manage timely campus updates.",
    solution:
      "A component-driven React and TypeScript portal combines responsive public pages with an authenticated administration experience and live announcement tools.",
    details: [
      "Authenticated role-based admin dashboard",
      "Live campus news ticker",
      "Responsive desktop, tablet, and mobile layouts",
      "Interactive institutional content sections",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://gakwebsite.netlify.app/",
    source: "portfolio",
  },
];
