"use client";

import React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import {
  Target,
  Code2,
  ShieldCheck,
  Users,
  Check,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function WhyHantalyze() {
  const comparisonRows = [
    {
      metric: "Source Code & IP Ownership",
      traditionalAgency: "Often held hostage or vague licensing",
      freelancer: "Disorganized or missing git history",
      hantalyze: "100% Client-Owned Git Repo from Day 1",
    },
    {
      metric: "Communication Channel",
      traditionalAgency: "Filtered through 3 layers of account reps",
      freelancer: "Unpredictable response or ghosting",
      hantalyze: "Direct Slack/WhatsApp with Lead Engineer",
    },
    {
      metric: "Architecture & Code Standards",
      traditionalAgency: "Bloated template churn & outsourced juniors",
      freelancer: "Quick hacks without schema validation",
      hantalyze: "Strict TypeScript, Clean Modular Architecture",
    },
    {
      metric: "Milestone & Sprint Transparency",
      traditionalAgency: "Vague monthly reports with hidden delays",
      freelancer: "Missed deadlines without prior notice",
      hantalyze: "Bi-weekly live staging demos & changelogs",
    },
    {
      metric: "Post-Launch Handover & Runbook",
      traditionalAgency: "Expensive lock-in support retainers",
      freelancer: "Zero documentation, difficult to maintain",
      hantalyze: "Comprehensive runbooks & developer onboarding",
    },
  ];

  const pillars = [
    {
      icon: Target,
      title: "Business-First Engineering",
      description:
        "We dissect your operational workflows and commercial goals before writing a single line of schema or UI code.",
    },
    {
      icon: Code2,
      title: "Zero Technical Debt Architecture",
      description:
        "Engineered with strict TypeScript, runtime schema validation (Zod), and ACID transactions for reliable scaling.",
    },
    {
      icon: ShieldCheck,
      title: "Absolute Code & Asset Ownership",
      description:
        "You own 100% of the intellectual property, database migrations, CI/CD scripts, and production keys from day one.",
    },
    {
      icon: Users,
      title: "Direct Principal Engineer Access",
      description:
        "No non-technical account managers playing telephone. You collaborate directly with the engineers writing your code.",
    },
  ];

  return (
    <Section variant="soft-blue" id="why-us" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          label="Why Choose Hantalyze"
          title="Engineered for Business Outcomes, Not Just the Spec Sheet"
          description="We combine principal software craftsmanship with operational pragmatism to deliver software that gives your business an unfair advantage."
        />

        {/* 12-Column Editorial & Comparison Matrix Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Core Engineering Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              A high-accountability engineering partner for serious businesses.
            </h3>
            <p className="text-sm text-secondary-text leading-relaxed">
              Most software projects fail because of misaligned incentives: bloated agencies want billable hours, and cheap freelancers take shortcuts that cost tens of thousands to rebuild later. Hantalyze operates as an elite, high-velocity engineering extension of your team.
            </p>

            <div className="space-y-3 pt-2">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-xl liquid-glass-subtle border-slate-200/80 shadow-xs flex items-start gap-3.5 hover:shadow-card transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-secondary-text mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Transparent Comparison Matrix */}
          <div className="lg:col-span-7">
            <div className="liquid-glass rounded-2xl border-slate-200/90 p-5 sm:p-6 shadow-card space-y-4 relative overflow-hidden">
              {/* Specular Highlight Line */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent pointer-events-none" />

              <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    The Delivery Model Comparison
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    How Hantalyze compares to conventional development options
                  </p>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-mono bg-blue-50 text-primary-blue rounded-full font-semibold border border-blue-100 whitespace-nowrap">
                  Operational Standard
                </span>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono text-[11px]">
                      <th className="py-2.5 pr-3 font-semibold">Evaluation Criteria</th>
                      <th className="py-2.5 px-3 font-semibold text-slate-400">Traditional Agency</th>
                      <th className="py-2.5 pl-3 font-bold text-primary-blue bg-blue-50/50 rounded-t-lg">
                        Hantalyze Studio
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {comparisonRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 pr-3 font-medium text-slate-900">
                          {row.metric}
                        </td>
                        <td className="py-3 px-3 text-slate-500">
                          <div className="flex items-start gap-1.5">
                            <X className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                            <span>{row.traditionalAgency}</span>
                          </div>
                        </td>
                        <td className="py-3 pl-3 font-semibold text-slate-900 bg-blue-50/30">
                          <div className="flex items-start gap-1.5 text-primary-blue">
                            <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{row.hantalyze}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bottom CTA in Card */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Ready for a transparent, engineering-first partnership?
                </span>
                <Button href="/contact" variant="primary" size="sm" className="gap-1.5 font-semibold">
                  <span>Schedule Technical Discovery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
