"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  Code2,
  Smartphone,
  Server,
  Database,
  Bot,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";

type StackCategory = "all" | "web" | "mobile" | "backend" | "data" | "ai";

interface TechItem {
  name: string;
  category: StackCategory;
  role: string;
  status: "Core Standard" | "Production" | "High Concurrency";
  rationale: string;
  metrics: string;
}

const techStack: TechItem[] = [
  {
    name: "Next.js 14",
    category: "web",
    role: "Full-Stack Web Framework",
    status: "Core Standard",
    rationale: "App Router architecture enabling Server Actions, Edge SSR, and automatic Core Web Vitals optimization.",
    metrics: "Sub-second TTFB & SSR caching",
  },
  {
    name: "TypeScript",
    category: "web",
    role: "Language & Type System",
    status: "Core Standard",
    rationale: "100% strict type safety eliminating runtime exceptions and ensuring airtight contracts across API boundaries.",
    metrics: "Zero implicit-any codebase standard",
  },
  {
    name: "React Native",
    category: "mobile",
    role: "Cross-Platform Mobile Engine",
    status: "Production",
    rationale: "Native performance on iOS and Android with maximum code reusability and native sensor bridge access.",
    metrics: "88%+ code sharing between platforms",
  },
  {
    name: "Tailwind CSS",
    category: "web",
    role: "Design Token Architecture",
    status: "Core Standard",
    rationale: "Zero-runtime atomic utility styles maintaining responsive consistency and accessible design tokens.",
    metrics: "< 15kb production CSS footprint",
  },
  {
    name: "Node.js & Express",
    category: "backend",
    role: "API Gateway & Microservices",
    status: "High Concurrency",
    rationale: "Non-blocking event-driven backend service layer optimized for high-throughput JSON transactions.",
    metrics: "Horizontal scale with clustering",
  },
  {
    name: "PostgreSQL / SQL",
    category: "data",
    role: "Relational Ledger Database",
    status: "Core Standard",
    rationale: "Strict ACID guarantees, normalized multi-table transactions, and foreign key constraints for zero data loss.",
    metrics: "SERIALIZABLE isolation support",
  },
  {
    name: "MongoDB",
    category: "data",
    role: "Document & Flexible Store",
    status: "Production",
    rationale: "High-velocity unstructured document storage for dynamic catalogs, activity logs, and event streams.",
    metrics: "Dynamic schema indexing",
  },
  {
    name: "SQLite (Local Mobile)",
    category: "mobile",
    role: "Embedded Offline Database",
    status: "Production",
    rationale: "Zero-latency local device storage powering offline inspection workflows and background synchronization.",
    metrics: "Zero network latency for field workers",
  },
  {
    name: "OpenAI & Claude APIs",
    category: "ai",
    role: "Applied LLM Inference",
    status: "Production",
    rationale: "Structured JSON schema output validation for automated lead qualification and intelligent document parsing.",
    metrics: "< 400ms contextual triage",
  },
  {
    name: "REST & Webhooks",
    category: "backend",
    role: "Inter-System Integrations",
    status: "Core Standard",
    rationale: "Idempotent, versioned API contracts connecting third-party payment gateways, CRM tools, and ERP nodes.",
    metrics: "100% idempotent retry handlers",
  },
];

export function TechnologySection() {
  const [activeCategory, setActiveCategory] = useState<StackCategory>("all");

  const categories: { id: StackCategory; label: string; icon: React.ElementType }[] = [
    { id: "all", label: "All Technologies", icon: Layers },
    { id: "web", label: "Web & Frontend", icon: Code2 },
    { id: "mobile", label: "Mobile Apps", icon: Smartphone },
    { id: "backend", label: "Backend & APIs", icon: Server },
    { id: "data", label: "Databases & SQL", icon: Database },
    { id: "ai", label: "Applied AI", icon: Bot },
  ];

  const filteredTech =
    activeCategory === "all"
      ? techStack
      : techStack.filter((t) => t.category === activeCategory);

  return (
    <Section variant="secondary" id="technology" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          label="Technology Standards"
          title="Battle-Tested Tools. Chosen with Purpose."
          description="We do not chase transient hype. We select engineering tools proven for reliability, security, long-term maintainability, and enterprise scalability."
        />

        {/* Filter Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-primary-blue text-white shadow-card ring-2 ring-primary-blue/30"
                    : "liquid-glass-subtle text-slate-700 border-slate-200/80 hover:bg-white hover:border-slate-300"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stack Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredTech.map((tech) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="liquid-glass rounded-xl p-5 border-slate-200/80 shadow-card hover:border-primary-blue/60 hover:shadow-elevated transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle Specular Top Highlight */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-blue/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                      {tech.role}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold border ${
                        tech.status === "Core Standard"
                          ? "bg-blue-50 text-primary-blue border-blue-100"
                          : tech.status === "High Concurrency"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {tech.status}
                    </span>
                  </div>

                  {/* Technology Name */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-blue transition-colors">
                    {tech.name}
                  </h3>

                  {/* Rationale */}
                  <p className="text-xs text-secondary-text leading-relaxed">
                    {tech.rationale}
                  </p>
                </div>

                {/* Performance Metric Badge */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <Zap className="w-3.5 h-3.5 text-cyan-600" />
                    {tech.metrics}
                  </span>
                  <span className="text-emerald-600 font-semibold">Verified</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
