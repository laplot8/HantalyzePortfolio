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
  Activity,
  Radio,
  Check,
  Laptop,
} from "lucide-react";

type ArchitectureTab = "web" | "mobile" | "ai" | "enterprise";
type ViewMode = "preview" | "code";

export function Hero() {
  const [activeTab, setActiveTab] = useState<ArchitectureTab>("web");
  const [viewMode, setViewMode] = useState<ViewMode>("preview");
  const [syncedCount, setSyncedCount] = useState<number>(3);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const handleSimulateSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setSyncedCount(0);
      setIsSyncing(false);
    }, 900);
  };

  const tabData = {
    web: {
      title: "Full-Stack Web Platforms",
      tech: "Next.js 14 • TypeScript • Tailwind",
      status: "Production Ready",
      metrics: [
        { label: "Rendering", value: "SSR / Edge" },
        { label: "Type Safety", value: "100% Strict" },
        { label: "LCP Target", value: "< 1.1s" },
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
        { label: "Latency", value: "310ms avg" },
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
    <Section variant="white" spacing="none" className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden relative">
      {/* Background Architectural Grid & Subtle Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[8%] w-[580px] h-[580px] bg-blue-100/60 rounded-full blur-3xl opacity-70 animate-fluid-1" />
        <div className="absolute top-[16%] right-[6%] w-[500px] h-[500px] bg-cyan-100/50 rounded-full blur-3xl opacity-60 animate-fluid-2" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Authoritative Executive Positioning */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-primary-blue animate-pulse" />
              <span className="text-xs font-mono font-semibold text-primary-blue tracking-tight">
                Software Engineering & Solutions Studio &bull; {siteConfig.address.city}, Pakistan
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-display font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Engineering software that solves{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-cyan-600">
                real business problems.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-body-lg text-secondary-text max-w-xl leading-relaxed">
              Hantalyze builds custom web platforms, native-feel mobile applications, internal operations software, and practical AI automation pipelines. We engineer scalable codebases tailored to how your business actually operates.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-3.5 items-center pt-1">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="gap-2 shadow-card hover:shadow-elevated transition-all group font-semibold"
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

            {/* Grounded Trust Pillars */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <Code2 className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                    Code Quality
                  </h4>
                </div>
                <p className="text-xs font-bold text-slate-900">Strict TypeScript</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Modular architecture</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <ShieldCheck className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                    Delivery Model
                  </h4>
                </div>
                <p className="text-xs font-bold text-slate-900">Milestone Driven</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Sprint demos & staging</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-primary-blue">
                  <Zap className="w-4 h-4" />
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                    IP Ownership
                  </h4>
                </div>
                <p className="text-xs font-bold text-slate-900">100% Client Owned</p>
                <p className="text-[11px] text-slate-500 hidden sm:block">Full repo handover</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dual-Mode Interactive Product & Architecture Canvas */}
          <div className="lg:col-span-6 relative">
            {/* Ambient Fluid Glow Behind Frame */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-blue-600/25 via-cyan-400/20 to-indigo-600/20 rounded-3xl blur-2xl -z-10 opacity-75" />

            {/* Main Container Card with Liquid Glass Dark Material */}
            <div className="liquid-glass-dark text-white rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4 relative overflow-hidden">
              {/* Specular Edge Refraction Line */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />

              {/* Card Window Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/90 text-xs">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/90" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/90" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/90" />
                  </div>
                  <span className="font-mono text-slate-400 ml-2 hidden sm:flex items-center gap-1.5 text-[11px]">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    hantalyze-core-v2.4
                  </span>
                </div>

                {/* Dual Mode Switcher Toggle */}
                <div className="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setViewMode("preview")}
                    className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                      viewMode === "preview"
                        ? "bg-primary-blue text-white shadow-xs font-semibold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Laptop className="w-3 h-3" />
                    <span><span className="hidden sm:inline">Live </span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("code")}
                    className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                      viewMode === "code"
                        ? "bg-primary-blue text-white shadow-xs font-semibold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Code2 className="w-3 h-3" />
                    <span><span className="hidden sm:inline">Architecture </span>Spec</span>
                  </button>
                </div>
              </div>

              {/* Module Navigation Tabs */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900/90 rounded-xl border border-slate-800/80 text-xs font-medium">
                {(["web", "mobile", "ai", "enterprise"] as ArchitectureTab[]).map((tab) => {
                  const labels = {
                    web: "Web App",
                    mobile: "Mobile",
                    ai: "AI Pipeline",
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
                          ? "bg-slate-800 text-cyan-300 font-semibold border border-slate-700/80 shadow-xs"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{labels[tab]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic View Area: Preview Canvas vs Code Spec */}
              <AnimatePresence mode="wait">
                {viewMode === "preview" ? (
                  <motion.div
                    key={`preview-${activeTab}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    {/* 1. WEB APP LIVE DASHBOARD PREVIEW */}
                    {activeTab === "web" && (
                      <div className="bg-slate-900/90 rounded-xl border border-slate-800 p-3.5 space-y-3">
                        {/* Mini Dashboard Nav */}
                        <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="font-semibold text-white tracking-tight">SmartMart Logistics Platform</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 hidden sm:inline">
                              99.98% Uptime
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-cyan-400">Live SSR Cluster</span>
                        </div>

                        {/* Interactive Sparkline Metrics */}
                        <div className="grid grid-cols-3 gap-2">
                          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block">Revenue</span>
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1 mt-0.5">
                              <span className="text-xs sm:text-sm font-bold text-white">$148,250</span>
                              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-400 font-semibold">+18.4%</span>
                            </div>
                            <svg className="w-full h-4 mt-1.5 stroke-emerald-400 fill-none" viewBox="0 0 100 20">
                              <path d="M0,16 L15,14 L30,17 L45,10 L60,12 L75,6 L90,8 L100,2" strokeWidth="2" />
                            </svg>
                          </div>

                          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block">Throughput</span>
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1 mt-0.5">
                              <span className="text-xs sm:text-sm font-bold text-white">1,420/s</span>
                              <span className="text-[9px] sm:text-[10px] font-mono text-cyan-400 font-semibold">Edge</span>
                            </div>
                            <svg className="w-full h-4 mt-1.5 stroke-cyan-400 fill-none" viewBox="0 0 100 20">
                              <path d="M0,14 L20,11 L40,15 L60,8 L80,10 L100,4" strokeWidth="2" />
                            </svg>
                          </div>

                          <div className="p-2 sm:p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                            <span className="text-[9px] sm:text-[10px] font-mono uppercase text-slate-400 block">Avg Latency</span>
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1 mt-0.5">
                              <span className="text-xs sm:text-sm font-bold text-white">42ms</span>
                              <span className="text-[9px] sm:text-[10px] font-mono text-slate-400">p95</span>
                            </div>
                            <svg className="w-full h-4 mt-1.5 stroke-blue-400 fill-none" viewBox="0 0 100 20">
                              <path d="M0,12 L25,12 L50,11 L75,10 L100,8" strokeWidth="2" />
                            </svg>
                          </div>
                        </div>

                        {/* Recent Orders Micro-Table */}
                        <div className="rounded-lg bg-slate-950/80 border border-slate-800 overflow-hidden text-[11px]">
                          <div className="grid grid-cols-4 px-2.5 sm:px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-slate-400 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider">
                            <span>Order</span>
                            <span>Destination</span>
                            <span className="text-center">Status</span>
                            <span className="text-right">Latency</span>
                          </div>
                          <div className="divide-y divide-slate-800/60 font-mono">
                            <div className="grid grid-cols-4 px-2.5 sm:px-3 py-1.5 items-center text-slate-300 text-[10px] sm:text-[11px]">
                              <span className="font-semibold text-cyan-300">#ORD-9821</span>
                              <span className="text-slate-400 truncate">Gujranwala</span>
                              <div className="text-center">
                                <span className="text-emerald-400 font-sans text-[9px] sm:text-[10px] font-semibold bg-emerald-950 px-1 sm:px-1.5 py-0.5 rounded">Processed</span>
                              </div>
                              <span className="text-slate-400 text-right">38ms</span>
                            </div>
                            <div className="grid grid-cols-4 px-2.5 sm:px-3 py-1.5 items-center text-slate-300 text-[10px] sm:text-[11px]">
                              <span className="font-semibold text-cyan-300">#ORD-9822</span>
                              <span className="text-slate-400 truncate">Lahore</span>
                              <div className="text-center">
                                <span className="text-emerald-400 font-sans text-[9px] sm:text-[10px] font-semibold bg-emerald-950 px-1 sm:px-1.5 py-0.5 rounded">Dispatched</span>
                              </div>
                              <span className="text-slate-400 text-right">41ms</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 2. MOBILE APP OFFLINE INSPECTION PREVIEW */}
                    {activeTab === "mobile" && (
                      <div className="bg-slate-900/90 rounded-xl border border-slate-800 p-3.5 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="font-semibold text-white">Field Inspector Pro &bull; Device Mockup</span>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-400 border border-amber-800/60">
                            Offline Engine Ready
                          </span>
                        </div>

                        {/* Mobile Inspection Card */}
                        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <div>
                              <p className="font-bold text-white">Site Inspection #402</p>
                              <p className="text-[11px] text-slate-400">Gujranwala Industrial Zone &bull; Unit 4B</p>
                            </div>
                            <span className="text-[10px] font-mono bg-blue-950 text-cyan-300 px-2 py-0.5 rounded border border-blue-800/60">
                              In Progress
                            </span>
                          </div>

                          {/* Inspection Checklist */}
                          <div className="space-y-1.5 text-xs font-mono">
                            <div className="flex items-center justify-between p-1.5 bg-slate-900/80 rounded border border-slate-800">
                              <span className="flex items-center gap-2 text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                Pressure & Safety Valves
                              </span>
                              <span className="text-emerald-400 text-[10px]">Verified</span>
                            </div>
                            <div className="flex items-center justify-between p-1.5 bg-slate-900/80 rounded border border-slate-800">
                              <span className="flex items-center gap-2 text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                High-Voltage Circuitry
                              </span>
                              <span className="text-emerald-400 text-[10px]">Passed</span>
                            </div>
                            <div className="flex items-center justify-between p-1.5 bg-slate-900/80 rounded border border-slate-800">
                              <span className="flex items-center gap-2 text-slate-300">
                                <Radio className="w-3.5 h-3.5 text-cyan-400" />
                                3 High-Res Photos Cached
                              </span>
                              <span className="text-cyan-300 text-[10px]">SQLite Local</span>
                            </div>
                          </div>

                          {/* Interactive Sync Trigger Button */}
                          <div className="pt-1 flex items-center justify-between">
                            <span className="text-[11px] font-mono text-slate-400">
                              {syncedCount > 0 ? `${syncedCount} records queued offline` : "All records synced to cloud"}
                            </span>
                            <button
                              type="button"
                              onClick={handleSimulateSync}
                              disabled={isSyncing || syncedCount === 0}
                              className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-white rounded text-xs font-medium transition-colors flex items-center gap-1.5"
                            >
                              {isSyncing ? (
                                <>
                                  <span className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                  <span>Syncing...</span>
                                </>
                              ) : syncedCount > 0 ? (
                                <>
                                  <Zap className="w-3 h-3" />
                                  <span>Sync Queue</span>
                                </>
                              ) : (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span>Synced</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 3. APPLIED AI PIPELINE PREVIEW */}
                    {activeTab === "ai" && (
                      <div className="bg-slate-900/90 rounded-xl border border-slate-800 p-3.5 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                          <div className="flex items-center gap-2">
                            <Bot className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="font-semibold text-white">Intelligent Context Classifier</span>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-cyan-300 border border-blue-800/60">
                            Latency: 310ms
                          </span>
                        </div>

                        {/* Pipeline Stages */}
                        <div className="space-y-2 text-xs">
                          {/* Step 1: Input */}
                          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                              Incoming Inquiry Stream
                            </span>
                            <p className="text-slate-200 font-sans italic text-xs">
                              &ldquo;We need a custom multi-warehouse ERP with offline barcode scanning for our 3 factories.&rdquo;
                            </p>
                          </div>

                          {/* Step 2: Vector Routing */}
                          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                            <div className="p-2 rounded bg-slate-950 border border-slate-800">
                              <span className="text-[10px] text-slate-400 block">Vector Match Score</span>
                              <span className="text-emerald-400 font-bold">Cosine: 0.968</span>
                            </div>
                            <div className="p-2 rounded bg-slate-950 border border-slate-800">
                              <span className="text-[10px] text-slate-400 block">Classified Intent</span>
                              <span className="text-cyan-300 font-bold">Enterprise ERP</span>
                            </div>
                          </div>

                          {/* Step 3: Structured Payload */}
                          <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-[10px] text-slate-300">
                            <span className="text-slate-400 block mb-0.5">Structured Automation Dispatch:</span>
                            <p className="text-emerald-400">
                              &#123; priority: &quot;high&quot;, route: &quot;principal_architect&quot;, SLA: &quot;&lt; 2h&quot; &#125;
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 4. ERP / SQL LEDGER PREVIEW */}
                    {activeTab === "enterprise" && (
                      <div className="bg-slate-900/90 rounded-xl border border-slate-800 p-3.5 space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                          <div className="flex items-center gap-2">
                            <Layers className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="font-semibold text-white">Relational Ledger & RBAC Integrity</span>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
                            ACID Compliant
                          </span>
                        </div>

                        {/* Transaction Pipeline Graphic */}
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2 text-xs font-mono">
                          <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-slate-800/60">
                            <span className="text-slate-400">Isolation Level:</span>
                            <span className="text-white font-bold">SERIALIZABLE</span>
                          </div>
                          <div className="space-y-1 text-[11px]">
                            <p className="text-cyan-400">&gt; BEGIN TRANSACTION #TX-84920;</p>
                            <p className="text-slate-300 pl-3">&bull; SELECT * FROM stock FOR UPDATE;</p>
                            <p className="text-slate-300 pl-3">&bull; UPDATE warehouse_b SET qty = qty - 120;</p>
                            <p className="text-slate-300 pl-3">&bull; INSERT INTO audit_log (actor, hash);</p>
                            <p className="text-emerald-400">&gt; COMMIT TRANSACTION [0.8ms];</p>
                          </div>
                          <div className="pt-2 border-t border-slate-800 flex justify-between text-[10px] text-slate-400">
                            <span>Zero Reconciliation Drift</span>
                            <span className="text-emerald-400">Ledger Verified</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  /* CODE & ARCHITECTURE SPEC VIEW */
                  <motion.div
                    key={`code-${activeTab}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    {/* System Architecture Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div>
                        <h3 className="text-sm font-bold text-white tracking-tight">
                          {tabData[activeTab].title}
                        </h3>
                        <p className="text-xs text-cyan-400 font-mono mt-0.5">
                          {tabData[activeTab].tech}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 text-[11px] font-mono bg-blue-950 text-cyan-300 rounded border border-blue-800/60 font-medium">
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
                    <div className="rounded-xl bg-black/70 border border-slate-800/80 p-3.5 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/60 text-[10px] text-slate-400">
                        <span>production_module.ts</span>
                        <span className="text-cyan-400">TypeScript &bull; Strict Mode</span>
                      </div>
                      <pre className="text-slate-300 whitespace-pre">
                        <code>{tabData[activeTab].codeSnippet}</code>
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Console Footer */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/90">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Engineering Standard: Zero Technical Debt
                </span>
                <span className="text-cyan-400 hover:underline cursor-pointer">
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
