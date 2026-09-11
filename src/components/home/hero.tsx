"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Smartphone,
  Cpu,
  Bot,
  Zap,
  Layers,
  Terminal,
  Database,
  Activity,
  Sparkles,
} from "lucide-react";

type ArchitectureTab = "web" | "mobile" | "ai" | "enterprise";

export function Hero() {
  const [activeTab, setActiveTab] = useState<ArchitectureTab>("web");

  const tabData = {
    web: {
      title: "Full-Stack Web Platforms",
      tech: "Next.js 14 • TypeScript • Tailwind",
      status: "Production Ready",
      metrics: [
        { label: "Rendering", value: "SSR / Static" },
        { label: "Type Safety", value: "100% Strict" },
        { label: "LCP Target", value: "< 1.2s" },
      ],
      codeSnippet: `// Next.js App Router Server Action
export async function processOrder(data: OrderInput) {
  const validated = orderSchema.parse(data);
  const result = await db.transaction(async (tx) => {
    return await tx.orders.create({ data: validated });
  });
  revalidatePath('/dashboard/inventory');
  return { success: true, orderId: result.id };
}`,
    },
    mobile: {
      title: "Cross-Platform Mobile Apps",
      tech: "React Native • iOS & Android • SQLite",
      status: "Offline First",
      metrics: [
        { label: "Target OS", value: "iOS + Android" },
        { label: "Local Cache", value: "SQLite Encrypted" },
        { label: "Sync Engine", value: "Background Auto" },
      ],
      codeSnippet: `// Offline-First Sync Handler
export async function syncFieldInspections() {
  const pending = await localDb.getUnsyncedRecords();
  if (!navigator.onLine || !pending.length) return;
  const batch = await api.syncQueue(pending);
  await localDb.markSynced(batch.syncedIds);
  notifyInspector({ count: batch.syncedIds.length });
}`,
    },
    ai: {
      title: "Applied AI & Automation",
      tech: "Claude / GPT-4 • Embeddings • Workers",
      status: "Active Pipeline",
      metrics: [
        { label: "Throughput", value: "1,200 req/hr" },
        { label: "Extraction", value: "Structured JSON" },
        { label: "Latency", value: "320ms avg" },
      ],
      codeSnippet: `// Context-Aware Routing Pipeline
export async function routeSupportTicket(inquiry: string) {
  const classification = await aiClient.classify({
    prompt: inquiry,
    schema: ticketCategorySchema,
    temperature: 0.1,
  });
  return dispatchToQueue(classification.category);
}`,
    },
    enterprise: {
      title: "Business Systems & Custom ERP",
      tech: "Relational SQL • RBAC • Cloud Sync",
      status: "Transaction Safe",
      metrics: [
        { label: "Architecture", value: "Modular Services" },
        { label: "Integrity", value: "ACID Compliant" },
        { label: "Security", value: "JWT + RBAC" },
      ],
      codeSnippet: `// Granular Role-Based Access Guard
export function requirePermission(role: Role, action: Action) {
  if (!rolePermissions[role]?.includes(action)) {
    throw new UnauthorizedError('Action restricted by RBAC');
  }
  return auditLog.record({ role, action, timestamp: Date.now() });
}`,
    },
  };

  return (
    <Section variant="white" spacing="none" className="pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden relative">
      {/* Dynamic Background Radial Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[15%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl opacity-70" />
        <div className="absolute top-[20%] right-[10%] w-[450px] h-[450px] bg-cyan-100/40 rounded-full blur-3xl opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Authoritative Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-100 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary-blue animate-pulse" />
              <span className="text-xs font-mono font-medium text-primary-blue tracking-tight">
                Software & Digital Solutions • {siteConfig.address.city}, Pakistan
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-display">
              Engineering software that solves real business problems.
            </h1>

            {/* Supporting Copy */}
            <p className="text-body-lg text-secondary-text max-w-xl leading-relaxed">
              Hantalyze builds custom web platforms, native-feel mobile applications, enterprise business tools, and practical AI automation pipelines. We engineer scalable codebases tailored to your operations.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-4 items-center pt-2">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="gap-2 shadow-card hover:shadow-elevated transition-all group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href="/work" variant="secondary" size="lg" className="gap-2">
                <span>View Case Studies</span>
                <span className="px-2 py-0.5 text-xs font-mono bg-slate-100 text-slate-700 rounded-full font-semibold">
                  3 Live
                </span>
              </Button>
            </div>

            {/* Grounded Trust Pillars (No fake stats) */}
            <div className="pt-8 border-t border-slate-200/80 grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <Code2 className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Code Quality
                  </h4>
                </div>
                <p className="text-xs font-semibold text-slate-900">Strict TypeScript</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Modular architecture</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <ShieldCheck className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Agile Delivery
                  </h4>
                </div>
                <p className="text-xs font-semibold text-slate-900">Milestone Driven</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Sprint demos & reports</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <Zap className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Integrity
                  </h4>
                </div>
                <p className="text-xs font-semibold text-slate-900">Production Ready</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Tested & secured</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Systems Architecture Console */}
          <div className="lg:col-span-6 relative">
            {/* Ambient Lighting Behind Console */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/15 via-cyan-400/10 to-indigo-500/15 rounded-3xl blur-2xl -z-10" />

            {/* Main Console Frame */}
            <div className="bg-slate-950 text-white border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4">
              {/* Console Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-mono text-slate-400 ml-2 flex items-center gap-1.5 text-[11px]">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    hantalyze-core-v2.4
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Architecture
                  </span>
                </div>
              </div>

              {/* Interactive Module Tabs */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-medium">
                {(["web", "mobile", "ai", "enterprise"] as ArchitectureTab[]).map((tab) => {
                  const labels = {
                    web: "Web App",
                    mobile: "Mobile",
                    ai: "AI Flow",
                    enterprise: "ERP / SQL",
                  };
                  const icons = {
                    web: Code2,
                    mobile: Smartphone,
                    ai: Bot,
                    enterprise: Layers,
                  };
                  const Icon = icons[tab];
                  const isSelected = activeTab === tab;

                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-1 sm:px-2 rounded-lg transition-all text-xs ${
                        isSelected
                          ? "bg-primary-blue text-white shadow-sm font-semibold"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{labels[tab]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Display */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* System Architecture Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div>
                      <h3 className="text-sm font-bold text-white tracking-tight">
                        {tabData[activeTab].title}
                      </h3>
                      <p className="text-xs text-blue-400 font-mono mt-0.5">
                        {tabData[activeTab].tech}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 text-[11px] font-mono bg-blue-950 text-blue-300 rounded border border-blue-800/60 font-medium">
                      {tabData[activeTab].status}
                    </span>
                  </div>

                  {/* Architecture Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {tabData[activeTab].metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800/80"
                      >
                        <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          {metric.label}
                        </p>
                        <p className="text-xs font-bold text-slate-200 mt-1 font-mono">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Clean Code Snippet View */}
                  <div className="rounded-xl bg-black/60 border border-slate-800/80 p-3.5 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/60 text-[10px] text-slate-400">
                      <span>production_module.ts</span>
                      <span className="text-blue-400">TypeScript</span>
                    </div>
                    <pre className="text-slate-300 whitespace-pre">
                      <code>{tabData[activeTab].codeSnippet}</code>
                    </pre>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Console Footer */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Telemetry: 100% Type Safe
                </span>
                <span className="text-slate-400">
                  Hantalyze Solutions Engine
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
