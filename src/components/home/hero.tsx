"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { motionTokens } from "@/lib/motion";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Code,
  Smartphone,
  Cpu,
  Bot,
  Zap,
  Layers,
} from "lucide-react";

export function Hero() {
  return (
    <Section variant="white" spacing="none" className="pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden relative">
      {/* Subtle Light Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-primary-blue animate-pulse" />
              <span className="text-xs font-mono font-medium text-primary-blue tracking-tight">
                {siteConfig.location}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-display">
              Software built around real business problems.
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-body-lg text-secondary-text max-w-xl leading-relaxed">
              Hantalyze builds modern web platforms, mobile applications, custom business software, and AI-powered solutions that help businesses operate smarter and grow.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-4 items-center pt-2">
              <Button href="/contact" variant="primary" size="lg" className="gap-2 shadow-card">
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                View Our Work
              </Button>
            </div>

            {/* Grounded Trust Badges (No fake stats) */}
            <div className="pt-8 border-t border-border grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">Engineering</h4>
                  <p className="text-xs font-medium text-primary-text mt-0.5">Strict TypeScript</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">Delivery</h4>
                  <p className="text-xs font-medium text-primary-text mt-0.5">Agile Milestones</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Zap className="w-5 h-5 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">Solutions</h4>
                  <p className="text-xs font-medium text-primary-text mt-0.5">Web, Mobile & AI</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Custom Multi-Layer Software Ecosystem Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Decorative Subtle Blue Backdrop Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100/60 via-slate-100/40 to-cyan-100/40 rounded-3xl blur-2xl -z-10" />

              {/* Main Container UI Shell */}
              <div className="bg-white border border-border rounded-card p-4 sm:p-6 shadow-elevated space-y-4">
                {/* Visual Header / System Status Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-border text-xs">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-slate-200" />
                      <span className="w-3 h-3 rounded-full bg-slate-200" />
                      <span className="w-3 h-3 rounded-full bg-slate-200" />
                    </div>
                    <span className="font-mono text-muted-text ml-2">hantalyze-core-v1.0</span>
                  </div>
                  <span className="px-2 py-0.5 font-mono text-[11px] bg-blue-50 text-primary-blue rounded border border-blue-100 font-medium">
                    System Active
                  </span>
                </div>

                {/* Grid Visual Layer: Desktop Dashboard + Code + Mobile App Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  {/* Web Platform Module (7 Columns) */}
                  <div className="sm:col-span-7 bg-secondary-bg border border-border rounded-xl p-3.5 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Code className="w-4 h-4 text-primary-blue" />
                        <span className="text-xs font-semibold text-primary-text">Web Application Platform</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">React / Next.js</span>
                    </div>

                    {/* Mock Module Activity */}
                    <div className="space-y-2 bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                      <div className="flex justify-between text-muted-text font-mono text-[11px]">
                        <span>Service Status</span>
                        <span className="text-emerald-600 font-semibold">Connected</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-primary-blue h-1.5 rounded-full w-4/5 animate-pulse" />
                      </div>
                      <div className="flex justify-between text-[11px] font-mono text-slate-500 pt-0.5">
                        <span>API Response</span>
                        <span>12ms</span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile App Module (5 Columns) */}
                  <div className="sm:col-span-5 bg-blue-50/60 border border-blue-100 rounded-xl p-3.5 flex flex-col justify-between space-y-2">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-primary-blue" />
                      <span className="text-xs font-semibold text-primary-text">Mobile iOS & Android</span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-blue-100 text-center space-y-1">
                      <div className="w-8 h-8 rounded-lg bg-blue-500 text-white font-bold flex items-center justify-center text-xs mx-auto">
                        H
                      </div>
                      <p className="text-[11px] font-mono text-slate-600">Cross-Platform</p>
                    </div>
                  </div>

                  {/* AI & Workflow Automation Module (6 Columns) */}
                  <div className="sm:col-span-6 bg-slate-50 border border-border rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-primary-blue" />
                      <span className="text-xs font-semibold text-primary-text">AI & Workflow Automation</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-600">LLM Pipeline</span>
                      <span className="text-primary-blue font-semibold">Active Bot</span>
                    </div>
                  </div>

                  {/* Custom Software & API Integration Module (6 Columns) */}
                  <div className="sm:col-span-6 bg-white border border-slate-200 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary-blue" />
                      <span className="text-xs font-semibold text-primary-text">Custom Business ERP</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono bg-secondary-bg p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-600">REST / SQL API</span>
                      <span className="text-emerald-600 font-semibold">Synced</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Visual Bar */}
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-muted-text border-t border-border">
                  <span>Hantalyze Solutions Architecture</span>
                  <span className="text-primary-blue font-semibold">Light Mode Verified</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
