"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { processData } from "@/content/process";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  FileCode,
  ShieldCheck,
  Send,
  Zap,
} from "lucide-react";

interface PhaseDetail {
  step: string;
  duration: string;
  focus: string;
  deliverables: string[];
  clientRole: string;
}

const phaseDetails: Record<string, PhaseDetail> = {
  "01": {
    step: "01",
    duration: "Week 1",
    focus: "Technical Discovery & Requirements Dissection",
    deliverables: [
      "Operational workflow map and existing bottleneck audit",
      "Core entity relationships & database requirements",
      "Third-party API audit and dependency mapping",
    ],
    clientRole: "Share current workflows, sample data sheets, and team access requirements.",
  },
  "02": {
    step: "02",
    duration: "Week 1–2",
    focus: "System Architecture & Scope Blueprint",
    deliverables: [
      "Detailed Technical PRD and milestone delivery agreement",
      "Normalized database schema (SQL / NoSQL) and ER diagram",
      "Fixed milestone pricing and sprint timeline breakdown",
    ],
    clientRole: "Review and sign off on milestone scope and deliverable boundaries.",
  },
  "03": {
    step: "03",
    duration: "Week 2–3",
    focus: "Component Design Systems & Data Flows",
    deliverables: [
      "Interactive UI/UX prototypes for key user flows",
      "Design tokens, responsive layout rules, and accessibility spec",
      "State management model and error-handling UX patterns",
    ],
    clientRole: "Review visual walkthroughs and validate user flow efficiency.",
  },
  "04": {
    step: "04",
    duration: "Sprint Cycles (2-4 Weeks)",
    focus: "Agile Engineering & Staging Builds",
    deliverables: [
      "Strict TypeScript modular codebase committed to your private repository",
      "Password-protected live staging environment with continuous deployment",
      "Bi-weekly interactive sprint reviews and changelog summaries",
    ],
    clientRole: "Test feature increments on staging URL and provide sprint feedback.",
  },
  "05": {
    step: "05",
    duration: "Pre-Release Week",
    focus: "Rigorous QA, Security & Performance Hardening",
    deliverables: [
      "Automated Playwright integration tests and cross-device audits",
      "OWASP security checks, RBAC boundary verification, and rate limiting",
      "Core Web Vitals tuning targeting 95+ Lighthouse scores",
    ],
    clientRole: "Perform User Acceptance Testing (UAT) with real operational team members.",
  },
  "06": {
    step: "06",
    duration: "Launch & Beyond",
    focus: "Production Deployment & Complete Asset Handover",
    deliverables: [
      "Zero-downtime production deployment to your cloud environment",
      "Comprehensive developer runbook, API documentation, and credentials handover",
      "Post-launch warranty bugfix coverage and ongoing maintenance option",
    ],
    clientRole: "Receive repository ownership, cloud admin credentials, and celebrate launch.",
  },
};

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>("01");
  const currentStep = processData.find((s) => s.step === selectedStep) || processData[0];
  const currentDetail = phaseDetails[selectedStep] || phaseDetails["01"];

  return (
    <Section variant="white" id="process" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          label="Engineering Methodology"
          title="A Disciplined, Transparent 6-Stage Delivery Pipeline"
          description="We eliminate ambiguity and project risk through structured architectural planning, bi-weekly live staging demos, and complete client ownership."
        />

        {/* Interactive Step Navigator Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-8">
          {processData.map((step) => {
            const isSelected = selectedStep === step.step;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setSelectedStep(step.step)}
                className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? "bg-primary-blue text-white border-primary-blue shadow-card ring-2 ring-primary-blue/30"
                    : "liquid-glass-subtle border-slate-200/80 text-slate-800 hover:bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? "text-blue-100" : "text-primary-blue"
                    }`}
                  >
                    {step.step}
                  </span>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  )}
                </div>
                <p className="text-sm font-bold mt-2 truncate">{step.title}</p>
              </button>
            );
          })}
        </div>

        {/* Focused Phase Deep Dive Canvas with Liquid Glass Dark Surface */}
        <div className="liquid-glass-dark rounded-2xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
          {/* Specular Edge Refraction Line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Phase Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl font-mono font-extrabold text-cyan-400">
                    {currentStep.step}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {currentStep.title}: {currentDetail.focus}
                    </h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      Estimated Duration: {currentDetail.duration}
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 font-semibold">
                  Phase {currentStep.step} of 06
                </span>
              </div>

              {/* Core Deliverables & Client Expectation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left: Concrete Deliverables */}
                <div className="md:col-span-7 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-cyan-400" />
                    Key Architectural Deliverables Produced
                  </h4>
                  <div className="space-y-2.5">
                    {currentDetail.deliverables.map((deliv, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-200 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Client Partnership & Timeline */}
                <div className="md:col-span-5 space-y-4">
                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      Client Involvement in This Phase
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentDetail.clientRole}
                    </p>
                  </div>

                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                      <Zap className="w-4 h-4" />
                      Transparency Guarantee
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      No surprise invoices or disappearing acts. Every milestone has explicit acceptance criteria and live staging demonstration.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 text-center">
          <Button href="/process" variant="secondary" size="lg" className="gap-2 font-semibold">
            <span>Read Detailed Engineering Process & FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
