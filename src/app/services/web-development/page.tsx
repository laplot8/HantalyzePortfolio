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
import { Globe, ArrowRight, Code2, ShieldCheck, Database, Layers, Layout, Server } from "lucide-react";

export const metadata = constructMetadata({
  title: "Web Development Services | Custom Web Applications",
  description:
    "Hantalyze engineers modern web applications, customer portals, SaaS platforms, and custom business websites using Next.js, React, and TypeScript.",
});

const webProblems: ProblemItem[] = [
  {
    problem: "Outdated or Slow Web Platforms",
    impact: "Slow loading speeds cause high visitor drop-off and poor search engine rankings.",
    solution: "We re-architect frontends using Next.js and TypeScript for sub-second page loads and optimized Core Web Vitals.",
  },
  {
    problem: "Manual Paper or Spreadsheet Workflows",
    impact: "Teams waste hours copying data across disconnected files, leading to errors and delays.",
    solution: "We build tailored web applications and customer portals that automate data capture and centralize operational records.",
  },
  {
    problem: "Disconnected Third-Party Software",
    impact: "Isolated software tools force manual data re-entry and create reporting silos.",
    solution: "We engineer robust REST and GraphQL API integrations connecting your web platform to your CRM, payment gateways, and databases.",
  },
];

const webDeliverables: DeliverableItem[] = [
  {
    title: "Full-Stack Web Applications",
    description: "Custom web software built around your unique business operations and data flows.",
  },
  {
    title: "SaaS Platforms & Dashboards",
    description: "Multi-tenant web products with role-based access control, analytics, and billing hooks.",
  },
  {
    title: "Customer & Client Portals",
    description: "Secure web portals allowing clients to manage orders, submit requests, and view updates.",
  },
  {
    title: "E-Commerce & Service Sites",
    description: "High-conversion web platforms with fast checkout, payment gateway integration, and inventory sync.",
  },
];

const webFaqs: FAQItem[] = [
  {
    question: "What web frameworks and technologies do you specialize in?",
    answer:
      "We primarily engineer web applications using React, Next.js (App Router), TypeScript, Tailwind CSS, Node.js, Express, MongoDB, and SQL databases. This modern stack delivers optimal speed, security, and developer maintainability.",
  },
  {
    question: "Can you redesign or upgrade an existing web platform?",
    answer:
      "Yes. We can refactor legacy websites or migrate legacy codebases to modern Next.js architecture while preserving existing data, SEO structures, and core integrations.",
  },
  {
    question: "Do you handle both frontend and backend development?",
    answer:
      "Yes. Hantalyze provides full-stack web engineering including UI/UX component design, responsive frontend development, REST/GraphQL API creation, database schema design, authentication, and deployment setup.",
  },
  {
    question: "How do you ensure web performance and technical SEO?",
    answer:
      "We build with server-side rendering (SSR) and static generation (SSG) in Next.js, optimize image assets, implement clean semantic HTML markup, and conduct automated audits to maintain top Core Web Vitals performance.",
  },
];

export default function WebDevelopmentPage() {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Services", href: "/services" },
          { label: "Web Development", href: "/services/web-development" },
        ]}
      />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="blue" className="gap-1">
                <Globe className="w-3.5 h-3.5" /> Full-Stack Web Engineering
              </Badge>

              <h1 className="text-h1">
                Web platforms built for real business workflows.
              </h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                Hantalyze builds modern websites, web applications, dashboards, portals, e-commerce experiences, and backend systems designed around concrete business requirements rather than rigid templates.
              </p>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Discuss Your Web Project</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/work" variant="secondary" size="lg">
                  View Web Case Studies
                </Button>
              </div>
            </div>

            {/* Custom Visual: Lightweight Web Ecosystem Component Composition */}
            <div className="lg:col-span-5">
              <Card className="bg-slate-50 border-slate-200 p-6 space-y-4 shadow-elevated">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-primary-blue" />
                    <span className="text-xs font-mono font-bold text-primary-text">Next.js Web Architecture</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded border border-blue-100 font-semibold">
                    SSR / SSG Enabled
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layout className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Frontend Layer</span>
                    </div>
                    <span className="font-mono text-muted-text">React / TypeScript</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">API & Middleware</span>
                    </div>
                    <span className="font-mono text-muted-text">REST / Node.js</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Database System</span>
                    </div>
                    <span className="font-mono text-muted-text">SQL / MongoDB</span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-center text-muted-text border-t border-slate-200">
                  Sub-second page loads • Clean modular code
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problems We Solve */}
      <ProblemsSection items={webProblems} />

      {/* What We Build */}
      <WhatWeBuild items={webDeliverables} />

      {/* Core Capabilities */}
      <Section variant="secondary" id="capabilities">
        <Container>
          <SectionHeading
            label="Capabilities"
            title="Technical Web Capabilities"
            description="Our web development team handles all aspects of modern web application architecture."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white space-y-3">
              <ShieldCheck className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Authentication & Security</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Role-based access controls (RBAC), OAuth social logins, session management, and encrypted data handling.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <Layers className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">API & Database Design</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Structured database modeling in PostgreSQL or MongoDB with scalable REST and GraphQL endpoints.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <Code2 className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Responsive Design Systems</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Accessible UI component systems built using Tailwind CSS for consistent desktop, tablet, and mobile UX.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Technologies */}
      <Section variant="white" id="technologies">
        <Container className="text-center">
          <SectionHeading
            label="Tech Stack"
            title="Technologies We Engineer Web Apps With"
            description="Proven tools chosen for performance, type safety, and maintainability."
            align="center"
          />

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-8">
            {["Next.js 14+", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "PostgreSQL / SQL", "REST APIs"].map((tech) => (
              <Badge key={tech} variant="blue" className="text-sm py-1.5 px-4 font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related Work */}
      <RelatedWorkSection category="Web App" />

      {/* FAQ */}
      <ServiceFAQ items={webFaqs} />

      {/* Final CTA */}
      <ServiceCTA
        title="Need a web platform engineered for your business?"
        description="Let's review your product specifications and map out a structured web implementation plan."
        primaryCtaText="Start Web Project"
      />
    </div>
  );
}
