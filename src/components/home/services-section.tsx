"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesData } from "@/content/services";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Bot,
  TrendingUp,
  CheckCircle2,
  Shield,
  Zap,
  Code2,
  Server,
  Layers,
  Sparkles,
} from "lucide-react";

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Bot,
  TrendingUp,
};

export function ServicesSection() {
  const [activeSlug, setActiveSlug] = useState<string>("web-development");

  const activeService =
    servicesData.find((s) => s.slug === activeSlug) || servicesData[0];
  const ActiveIcon = iconMap[activeService.iconName];

  // Specific architecture highlights per service
  const architectureHighlights: Record<
    string,
    {
      architectureTitle: string;
      badgeText: string;
      systemDescription: string;
      deliverables: string[];
      benchmark: { label: string; value: string }[];
    }
  > = {
    "web-development": {
      architectureTitle: "Next.js 14 Full-Stack App Router Architecture",
      badgeText: "High Concurrency • Edge Ready",
      systemDescription:
        "Modern SSR and Static Generation web platforms engineered for zero layout shift, sub-second TTFB, and secure server actions.",
      deliverables: [
        "Complete source code repository with clean Next.js 14 App Router layout",
        "Strict TypeScript types with Zod validation on all API inputs and outputs",
        "Responsive, accessible UI components built with Tailwind CSS & Framer Motion",
        "Automated CI/CD workflows and automated Lighthouse performance verification",
      ],
      benchmark: [
        { label: "Lighthouse Performance", value: "98+" },
        { label: "Core Web Vitals", value: "All Good" },
        { label: "Type Coverage", value: "100%" },
      ],
    },
    "mobile-app-development": {
      architectureTitle: "Offline-First Cross-Platform Architecture",
      badgeText: "iOS & Android • SQLite Synchronized",
      systemDescription:
        "React Native client architecture with an encrypted local SQLite database and background queue manager that never drops field data.",
      deliverables: [
        "Universal iOS and Android codebase with unified design system",
        "Resilient offline sync queue handling unstable cellular connections",
        "Biometric authentication (Face ID / Fingerprint) & encrypted storage",
        "App Store & Google Play submission and production release runbooks",
      ],
      benchmark: [
        { label: "Code Reusability", value: "88%+" },
        { label: "Cold Launch Time", value: "< 1.4s" },
        { label: "Crash-Free Rate", value: "> 99.9%" },
      ],
    },
    "custom-software": {
      architectureTitle: "Modular Multi-Tenant Business & ERP Architecture",
      badgeText: "ACID Guaranteed • RBAC Security",
      systemDescription:
        "Tailored internal tools, warehouse ledgers, and operational dashboards built to replace messy spreadsheets with structured transactional data.",
      deliverables: [
        "ACID-compliant relational database schema with automated migrations",
        "Granular Role-Based Access Control (RBAC) and comprehensive audit logging",
        "Custom workflow automation matching your exact organizational approval chains",
        "High-performance reporting engine with CSV/PDF export and real-time filters",
      ],
      benchmark: [
        { label: "Data Integrity", value: "Strict ACID" },
        { label: "Audit Trail", value: "Immutable" },
        { label: "Workflow Speedup", value: "Up to 60%" },
      ],
    },
    "ai-automation": {
      architectureTitle: "Applied LLM & Vector Retrieval Pipeline",
      badgeText: "Enterprise Privacy • Strict Schema",
      systemDescription:
        "Practical artificial intelligence integrations using embeddings and deterministic JSON schemas to automate repetitive triage and document analysis.",
      deliverables: [
        "Domain-specific vector database ingestion for company knowledge search",
        "Reliable prompt chains with fallback parsers and token-usage monitoring",
        "Automated support ticket classification and lead routing pipelines",
        "Strict boundary guards ensuring proprietary company data is never leaked",
      ],
      benchmark: [
        { label: "Extraction Accuracy", value: "99.2%" },
        { label: "Triage Latency", value: "< 400ms" },
        { label: "Human Escalation", value: "Filtered" },
      ],
    },
    "digital-marketing": {
      architectureTitle: "Technical SEO & High-Converting Web Infrastructure",
      badgeText: "Semantic Schema • Fast TTFB",
      systemDescription:
        "We build technical digital foundations where semantic structured data, programmatic metadata, and fast edge loading drive high-intent business leads.",
      deliverables: [
        "Structured JSON-LD Schema (Organization, Service, FAQ, Breadcrumb)",
        "Canonical routing, dynamic XML sitemaps, and strict OpenGraph previews",
        "Conversion funnel tracking with privacy-compliant analytics events",
        "Speed optimization for 100% Core Web Vitals pass rates on mobile & desktop",
      ],
      benchmark: [
        { label: "Schema Validation", value: "100% Valid" },
        { label: "Organic Crawlability", value: "Full Index" },
        { label: "Conversion Flow", value: "Optimized" },
      ],
    },
  };

  const currentArch =
    architectureHighlights[activeSlug] ||
    architectureHighlights["web-development"];

  return (
    <Section variant="secondary" id="services" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          label="Core Engineering Capabilities"
          title="From Operational Bottlenecks to Production Software"
          description="We deliver full-lifecycle engineering services designed around concrete business operations and measurable outcomes."
        />

        {/* 12-Column Interactive Solution Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Capability Selector */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold px-1">
              Select an Engineering Discipline
            </p>

            <div className="space-y-2.5">
              {servicesData.map((service) => {
                const Icon = iconMap[service.iconName];
                const isSelected = activeSlug === service.slug;

                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setActiveSlug(service.slug)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-4 ${
                      isSelected
                        ? "liquid-glass border-primary-blue/70 shadow-card ring-1 ring-primary-blue/20"
                        : "liquid-glass-subtle border-slate-200/70 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected
                          ? "bg-primary-blue text-white shadow-xs"
                          : "bg-blue-50 text-primary-blue"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900 truncate">
                          {service.title}
                        </h3>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-primary-blue animate-pulse flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-secondary-text mt-1 line-clamp-2 leading-relaxed">
                        {service.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {service.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[10px] font-mono bg-slate-100/90 text-slate-600 rounded border border-slate-200/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Architectural Deliverables & Solution Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="liquid-glass rounded-2xl border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6 relative overflow-hidden"
              >
                {/* Specular Highlight Line */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent pointer-events-none" />

                {/* Header with Title & Badge */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-slate-200/60">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center">
                        <ActiveIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-semibold uppercase text-primary-blue tracking-wider">
                        {activeService.title}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-1">
                      {currentArch.architectureTitle}
                    </h3>
                  </div>

                  <span className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {currentArch.badgeText}
                  </span>
                </div>

                {/* System Overview */}
                <p className="text-sm text-secondary-text leading-relaxed">
                  {currentArch.systemDescription}
                </p>

                {/* Benchmark Metrics Strip */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  {currentArch.benchmark.map((item, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="text-base font-bold text-slate-900 mt-0.5 font-mono">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Concrete Engineering Deliverables */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                    Standard Architectural Deliverables
                  </h4>
                  <div className="space-y-2.5">
                    {currentArch.deliverables.map((deliv, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-800"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Stack Tags */}
                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2">
                    Production Stack & Tooling
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeService.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono bg-blue-50/80 text-primary-blue rounded-md border border-blue-100 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <Button
                    href={`/services/${activeService.slug}`}
                    variant="primary"
                    className="gap-2 group font-semibold"
                  >
                    <span>Explore {activeService.title} In Detail</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>

                  <Button
                    href="/contact"
                    variant="link"
                    className="text-xs font-mono text-slate-600 hover:text-primary-blue"
                  >
                    Request Scope & Estimate &rarr;
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
