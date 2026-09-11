import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { ProblemsSection, ProblemItem } from "@/components/services/problems-section";
import { WhatWeBuild, DeliverableItem } from "@/components/services/what-we-build";
import { RelatedWorkSection } from "@/components/services/related-work-section";
import { ServiceFAQ, FAQItem } from "@/components/services/service-faq";
import { ServiceCTA } from "@/components/services/service-cta";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, ArrowRight, Table, Layers, ShieldCheck, Database, CheckCircle2, Workflow } from "lucide-react";

export const metadata = constructMetadata({
  title: "Custom Business Software Development | ERP & Internal Tools",
  description:
    "Hantalyze builds custom business software, operational ERP tools, inventory systems, and management portals tailored to eliminate spreadsheets and manual workflows.",
});

const customSoftwareProblems: ProblemItem[] = [
  {
    problem: "Spreadsheet & Manual Tracking Chaos",
    impact: "Managing inventory, sales, or tasks across multiple spreadsheets causes version conflicts, missing data, and manual errors.",
    solution: "We build unified business software that centralizes operational data into a single, secure cloud database with real-time tracking.",
  },
  {
    problem: "Rigid Off-the-Shelf Software",
    impact: "Commercial SaaS tools force teams to alter their proven operational workflows to fit standard software limitations.",
    solution: "We engineer custom business software built specifically around your existing operational processes and approval flows.",
  },
  {
    problem: "Lack of Operational Visibility",
    impact: "Business owners and managers lack instant reporting on inventory stock levels, order progress, and team task completion.",
    solution: "We create real-time operational dashboards with role-based access control and automated reporting views.",
  },
];

const customSoftwareDeliverables: DeliverableItem[] = [
  {
    title: "Operational ERP & Workflow Tools",
    description: "Custom internal software managing orders, inventory, procurement, and team task dispatching.",
  },
  {
    title: "Point-of-Sale (POS) & Inventory Systems",
    description: "Tailored sales recording and stock management tools for retail, distribution, and service businesses.",
  },
  {
    title: "Management & Reporting Dashboards",
    description: "Real-time analytics portals giving executives and managers immediate visibility into operational KPIs.",
  },
  {
    title: "Client & Vendor Management Portals",
    description: "Role-secured portals for vendors to track invoices, submit quotes, or coordinate supply deliverables.",
  },
];

const customSoftwareFaqs: FAQItem[] = [
  {
    question: "How do you analyze our business workflows before building software?",
    answer:
      "We begin with a scoping phase where our engineering team maps out your current operational steps, data inputs, approval paths, and pain points. We then design wireframes and data models specifically around your business operations.",
  },
  {
    question: "Can custom software replace our existing spreadsheets?",
    answer:
      "Yes. We can import historical spreadsheet data into a secure relational database (SQL) or MongoDB, build validated web forms for new data entry, and automate calculations that were previously done manually.",
  },
  {
    question: "Can custom software support different user access levels?",
    answer:
      "Yes. We implement granular Role-Based Access Control (RBAC) so managers, employees, field staff, and clients see only the data and action controls relevant to their specific role.",
  },
  {
    question: "Can custom business software be expanded as our company grows?",
    answer:
      "Yes. We engineer modular software architectures using clean TypeScript, Node.js, and structured databases so new modules, reports, or API integrations can be added cleanly in the future.",
  },
];

export default function CustomSoftwarePage() {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Services", href: "/services" },
          { label: "Custom Business Software", href: "/services/custom-software" },
        ]}
      />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="blue" className="gap-1">
                <Cpu className="w-3.5 h-3.5" /> Operational Software Engineering
              </Badge>

              <h1 className="text-h1">
                Software designed around your workflow — not the other way around.
              </h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                We build custom systems that replace spreadsheets, disconnected tools, repetitive processes, and inefficient workflows with software designed around the way a business operates.
              </p>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Discuss Custom Software</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/process" variant="secondary" size="lg">
                  Our Engineering Process
                </Button>
              </div>
            </div>

            {/* Custom Visual: Software Workflow Architecture Component */}
            <div className="lg:col-span-5">
              <Card className="bg-slate-50 border-slate-200 p-6 space-y-4 shadow-elevated">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-primary-blue" />
                    <span className="text-xs font-mono font-bold text-primary-text">Custom Business System</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded border border-blue-100 font-semibold">
                    Role-Based Access
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Table className="w-4 h-4 text-amber-600" />
                      <span className="font-semibold text-primary-text">Legacy Spreadsheets</span>
                    </div>
                    <span className="font-mono text-xs text-amber-600 font-medium">Replaced</span>
                  </div>

                  <div className="flex justify-center text-primary-blue">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-blue-100 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Centralized SQL / Mongo System</span>
                    </div>
                    <span className="font-mono text-emerald-600 font-semibold">Real-Time Data</span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-center text-muted-text border-t border-slate-200">
                  Custom Inventory • Task Dispatching • ERP Modules
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problems We Solve */}
      <ProblemsSection items={customSoftwareProblems} />

      {/* What We Build */}
      <WhatWeBuild items={customSoftwareDeliverables} />

      {/* Practical Methodology Approach */}
      <Section variant="secondary" id="approach">
        <Container>
          <SectionHeading
            label="Practical Approach"
            title="How We Engineering Custom Software Systems"
            description="We prioritize understanding your daily operations over throwing generic software frameworks at the problem."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-white space-y-2">
              <span className="text-sm font-mono font-bold text-primary-blue">01. Map Workflow</span>
              <h3 className="font-bold text-primary-text">Analyze Operations</h3>
              <p className="text-xs text-secondary-text leading-relaxed">
                Document daily tasks, data inputs, team roles, and current bottlenecks.
              </p>
            </Card>

            <Card className="bg-white space-y-2">
              <span className="text-sm font-mono font-bold text-primary-blue">02. Design Specs</span>
              <h3 className="font-bold text-primary-text">Define System Architecture</h3>
              <p className="text-xs text-secondary-text leading-relaxed">
                Structure database schemas, role permissions, and interface wireframes.
              </p>
            </Card>

            <Card className="bg-white space-y-2">
              <span className="text-sm font-mono font-bold text-primary-blue">03. Build & Validate</span>
              <h3 className="font-bold text-primary-text">Modular Engineering</h3>
              <p className="text-xs text-secondary-text leading-relaxed">
                Develop software modules with strict TypeScript and validate with real operational tests.
              </p>
            </Card>

            <Card className="bg-white space-y-2">
              <span className="text-sm font-mono font-bold text-primary-blue">04. Deploy & Support</span>
              <h3 className="font-bold text-primary-text">Production Handoff</h3>
              <p className="text-xs text-secondary-text leading-relaxed">
                Deploy to secure infrastructure, train your staff, and provide technical updates.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Technologies */}
      <Section variant="white" id="technologies">
        <Container className="text-center">
          <SectionHeading
            label="Backend Architecture"
            title="Technologies We Use for Custom Software"
            description="Robust backend tools built for operational data integrity."
            align="center"
          />

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-8">
            {["TypeScript", "Node.js", "Express", "PostgreSQL / SQL", "MongoDB", "REST APIs", "Role-Based Access Control"].map((tech) => (
              <Badge key={tech} variant="blue" className="text-sm py-1.5 px-4 font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related Work */}
      <RelatedWorkSection category="Custom Software" />

      {/* FAQ */}
      <ServiceFAQ items={customSoftwareFaqs} />

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to replace manual spreadsheets with custom software?"
        description="Schedule a technical consultation to map out your operational software requirements."
        primaryCtaText="Request Software Scoping"
      />
    </div>
  );
}
