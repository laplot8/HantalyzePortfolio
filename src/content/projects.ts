import { ProjectItem } from "@/types/project";

export const projectsData: ProjectItem[] = [
  {
    slug: "custom-erp-automation",
    title: "Operational ERP & Workflow Platform",
    shortTitle: "Operational ERP System",
    category: "Custom Software",
    serviceSlug: "custom-software",
    summary:
      "Integrated business management software automating inventory tracking, team tasking, and real-time operational reporting.",
    description:
      "A centralized operational platform engineered to replace fragmented spreadsheet tracking across inventory, procurement, and team task dispatches.",
    problem:
      "Fragmented spreadsheet workflows caused manual reporting delays, inventory discrepancies across departments, and a lack of real-time operational visibility for managers.",
    requirements: [
      "Centralized operational database with strict transaction integrity",
      "Role-based access control (RBAC) for managers, staff, and vendors",
      "Automated task dispatching and status tracking",
      "Real-time analytics dashboard for stock levels and order progress",
    ],
    approach:
      "We engineered a modular Next.js application backed by Node.js and a relational SQL database. We modeled the business data flows first, replacing manual data re-entry with validated web forms and background processing.",
    solution:
      "A fast, role-secured web portal that unifies stock tracking, task dispatches, and executive reporting into a single dashboard.",
    features: [
      {
        title: "Role-Based Access Control",
        description: "Granular permission tiers ensuring staff access only data relevant to their role.",
      },
      {
        title: "Real-Time Stock Audit",
        description: "Automated inventory recalculation upon order status changes to prevent stockouts.",
      },
      {
        title: "Executive Analytics View",
        description: "Live dashboard summarizing daily dispatch throughput and outstanding tasks.",
      },
    ],
    engineeringDetails: [
      {
        title: "Relational Database Schema",
        description: "Designed normalized SQL database tables with foreign key constraints to ensure 100% data integrity.",
      },
      {
        title: "Modular Next.js Architecture",
        description: "Built modular React components with Server-Side Rendering (SSR) for immediate data loading.",
      },
      {
        title: "REST API Endpoint Layer",
        description: "Engineered secure Node.js REST endpoints with JWT authentication and input validation middleware.",
      },
    ],
    challenges: [
      {
        challenge: "Migrating inconsistent historical data from multiple Excel sheets without losing order records.",
        solution: "Wrote custom data migration scripts with strict validation checks to clean and map spreadsheet rows into normalized SQL database tables.",
      },
      {
        challenge: "Preventing concurrent inventory edits when multiple staff updated stock simultaneously.",
        solution: "Implemented atomic database transactions and locking mechanisms to handle simultaneous updates reliably.",
      },
    ],
    results: [
      "Fully replaced spreadsheet-based stock tracking with a centralized cloud database.",
      "Established real-time stock and task visibility for operational managers.",
      "Eliminated manual data re-entry errors across department handoffs.",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "SQL", "Tailwind CSS", "REST APIs"],
    featured: true,
    isDevelopmentPlaceholder: true,
    gallery: [
      { caption: "Dashboard Overview & Inventory Tracking", type: "browser" },
      { caption: "Role-Based Access & Order Dispatch View", type: "browser" },
    ],
  },
  {
    slug: "cross-platform-field-app",
    title: "Cross-Platform Mobile Inspection Tool",
    shortTitle: "Field Inspection Mobile App",
    category: "Mobile App",
    serviceSlug: "mobile-app-development",
    summary:
      "Reliable mobile application for field engineers to record site inspections with offline-first data synchronization.",
    description:
      "A resilient React Native mobile app engineered for site inspectors to capture data offline in low-connectivity areas and sync automatically upon network connection.",
    problem:
      "Field engineers frequently lost internet connectivity at remote inspection sites, leading to lost reports, delayed data submissions, and paper-based double work.",
    requirements: [
      "Offline data collection with local database storage",
      "Automatic background data synchronization when connected",
      "Native device camera integration for photo evidence",
      "GPS geotagging for inspection verification",
    ],
    approach:
      "Built a React Native mobile application utilizing SQLite local storage and background API sync handlers to ensure inspectors can work without internet interruptions.",
    solution:
      "Enabled inspectors to complete field tasks uninterrupted, automatically syncing records and geotagged photos once connectivity resumes.",
    features: [
      {
        title: "Offline Sync Pipeline",
        description: "Local queueing system that saves reports locally and dispatches background API requests upon network reconnection.",
      },
      {
        title: "Photo & Geotag Capture",
        description: "Direct camera integration compressing inspection photos with embedded GPS coordinates.",
      },
      {
        title: "Structured Checklist Forms",
        description: "Dynamic mobile forms validating mandatory inspection fields prior to submission.",
      },
    ],
    engineeringDetails: [
      {
        title: "SQLite Local Storage Engine",
        description: "Embedded SQLite database holding active inspection templates and unsynced report queues.",
      },
      {
        title: "React Native Native Modules",
        description: "Bridged native iOS and Android location sensors and camera APIs for fast media capture.",
      },
      {
        title: "Resilient Retry Handlers",
        description: "Built API request retry strategies with exponential backoff to handle weak cellular signals gracefully.",
      },
    ],
    challenges: [
      {
        challenge: "Handling network drops mid-upload without corrupting report data or duplicating submissions.",
        solution: "Engineered idempotent API endpoints and local transaction IDs so interrupted uploads resume cleanly without duplicates.",
      },
    ],
    results: [
      "Enabled uninterrupted field inspections regardless of mobile network availability.",
      "Automated instant backend synchronization as soon as device reconnected.",
      "Eliminated manual paper report re-keying at the central office.",
    ],
    technologies: ["React Native", "TypeScript", "SQLite", "REST APIs", "Node.js"],
    featured: true,
    isDevelopmentPlaceholder: true,
    gallery: [
      { caption: "Mobile Inspection Checklist & Offline Sync", type: "mobile" },
      { caption: "Geotagged Photo Capture Interface", type: "mobile" },
    ],
  },
  {
    slug: "ai-support-automation",
    title: "AI Knowledge Assistant & Lead Qualifier",
    shortTitle: "AI Knowledge Bot & Qualifier",
    category: "AI & Automation",
    serviceSlug: "ai-automation",
    summary:
      "Context-aware AI bot integrated into client communications to answer product queries and qualify leads.",
    description:
      "An intelligent AI assistant integrated into website channels that answers technical queries using company documentation and routes qualified leads directly to sales representatives.",
    problem:
      "Support and sales teams spent significant hours answering repetitive basic questions rather than focusing on high-value client accounts.",
    requirements: [
      "Contextual query resolution based strictly on verified company docs",
      "Strict data privacy controls preventing public data leakage",
      "Automated CRM lead qualification and webhook handoff",
    ],
    approach:
      "Developed a custom LLM pipeline indexing verified internal documentation into a vector database with automated webhook dispatching.",
    solution:
      "Automated routine inquiries instantly while escalating qualified opportunities directly to sales representatives.",
    features: [
      {
        title: "Vector Document Retrieval (RAG)",
        description: "Indexed company FAQs and product manuals for hallucination-free factual answers.",
      },
      {
        title: "Automated Lead Qualification",
        description: "Analyzed inquiry intent and parsed visitor requirements into structured lead profiles.",
      },
      {
        title: "CRM Webhook Integration",
        description: "Dispatched qualified leads instantly to sales channels via REST webhooks.",
      },
    ],
    engineeringDetails: [
      {
        title: "Embeddings & Vector Search",
        description: "Converted company documentation into semantic vector embeddings for fast retrieval.",
      },
      {
        title: "OpenAI / LLM API Layer",
        description: "Configured system prompts with strict context boundaries to eliminate inaccurate answers.",
      },
      {
        title: "TypeScript Webhook Handler",
        description: "Built lightweight Node.js middleware for receiving webhooks and logging conversation threads securely.",
      },
    ],
    challenges: [
      {
        challenge: "Ensuring the AI assistant never hallucinates services or pricing outside official documentation.",
        solution: "Implemented strict RAG context prompts instructing the model to reply only using retrieved context snippets.",
      },
    ],
    results: [
      "Automated 24/7 answers to routine business and service inquiries.",
      "Provided instant lead handoff from website interactions directly to CRM.",
      "Maintained strict data privacy without using customer data to train public models.",
    ],
    technologies: ["TypeScript", "Node.js", "LLM APIs", "Vector Database", "REST APIs"],
    featured: true,
    isDevelopmentPlaceholder: true,
    gallery: [
      { caption: "Interactive AI Chatbot & Knowledge Search", type: "diagram" },
      { caption: "Automated CRM Lead Qualification Flow", type: "diagram" },
    ],
  },
];
