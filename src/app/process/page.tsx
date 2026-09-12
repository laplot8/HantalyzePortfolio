import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { processData } from "@/content/process";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ServiceCTA } from "@/components/services/service-cta";
import {
  Compass,
  FileCheck,
  Layout,
  Code2,
  CheckCircle2,
  Rocket,
  ArrowRight,
  UserCheck,
  Clock,
  Key,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Engineering & Development Process",
  description:
    "Explore Hantalyze's transparent 6-step engineering process: Discover, Scope, Design, Build, Validate, and Launch & Improve.",
});

const detailedProcess = [
  {
    step: "01",
    title: "Discover",
    icon: Compass,
    summary: "Understanding your core operational challenges, business goals, and current workflow friction.",
    details: [
      "Analyze current manual processes, spreadsheet workflows, or legacy tools.",
      "Identify target user roles, business constraints, and operational objectives.",
      "Determine integration requirements with existing databases or third-party APIs.",
    ],
    deliverable: "Documented Problem Definition & Objectives Scope",
  },
  {
    step: "02",
    title: "Scope",
    icon: FileCheck,
    summary: "Defining exact technical requirements, system architecture, deliverables, and milestone schedules.",
    details: [
      "Specify functional requirements, data models, and role-based permissions.",
      "Establish milestone deliverables, technical assumptions, and exclusions.",
      "Fix project scope and timeline expectations with clear milestone commitments.",
    ],
    deliverable: "Technical Specifications & Milestone Agreement",
  },
  {
    step: "03",
    title: "Design",
    icon: Layout,
    summary: "Designing responsive UI components, user flows, and database schemas around actual operations.",
    details: [
      "Create wireframes and intuitive UI component layouts in Tailwind CSS.",
      "Model normalized SQL or MongoDB database schemas for transaction integrity.",
      "Plan REST API endpoints and state management architecture.",
    ],
    deliverable: "Approved Interface Wireframes & System Schema Plan",
  },
  {
    step: "04",
    title: "Build",
    icon: Code2,
    summary: "Engineering clean, modular, and maintainable software using strict TypeScript standards.",
    details: [
      "Build modular frontend and backend codebases following clean code patterns.",
      "Implement authentication, authorization controls, and background handlers.",
      "Deploy working milestone builds to staging environments for continuous review.",
    ],
    deliverable: "Functional Staging Milestone Builds",
  },
  {
    step: "05",
    title: "Validate",
    icon: CheckCircle2,
    summary: "Conducting rigorous quality assurance, security checks, and cross-browser performance testing.",
    details: [
      "Test functional workflows against edge cases and real user data inputs.",
      "Verify cross-browser performance, mobile responsiveness, and Core Web Vitals.",
      "Audit security access controls, input sanitization, and API endpoint protection.",
    ],
    deliverable: "Quality-Assured Staging Candidate",
  },
  {
    step: "06",
    title: "Launch & Improve",
    icon: Rocket,
    summary: "Deploying to production infrastructure, handing over repository code, and providing ongoing support.",
    details: [
      "Deploy application to production cloud infrastructure with SSL and domain setup.",
      "Hand over 100% source code repository, database credentials, and documentation.",
      "Provide post-launch technical monitoring and iterative maintenance updates.",
    ],
    deliverable: "Production System Deployment & Code Handoff",
  },
];

const clientReadiness = [
  {
    icon: Compass,
    title: "Clear Business Context",
    description: "An overview of what your business does and the specific operational problem you want to solve.",
  },
  {
    icon: Key,
    title: "Access to Required Systems",
    description: "Credentials or API access to any legacy databases, domain registrars, or third-party services.",
  },
  {
    icon: UserCheck,
    title: "Decision-Maker Availability",
    description: "A designated project point-of-contact available for weekly sprint reviews and feedback.",
  },
  {
    icon: Clock,
    title: "Timely Feedback",
    description: "Prompt review of milestone staging builds to keep development schedules on track.",
  },
];

export default function ProcessPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Process", href: "/process" }]} />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="max-w-3xl space-y-6">
            <Badge variant="blue" className="gap-1">
              <Compass className="w-3.5 h-3.5" /> Engineering Methodology
            </Badge>

            <h1 className="text-h1">
              A clear process from problem to production.
            </h1>

            <p className="text-body-lg text-secondary-text leading-relaxed">
              Good software projects require clear requirements, realistic scope, thoughtful engineering, and continuous validation. We eliminate guesswork with a transparent 6-step development process.
            </p>

            <div className="flex flex-wrap gap-4 items-center pt-2">
              <Button href="/contact" variant="primary" size="lg" className="gap-2">
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                View Case Studies
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6-Step Detailed Process Breakdown */}
      <Section variant="secondary" id="methodology">
        <Container>
          <SectionHeading
            label="The 6 Steps"
            title="Detailed Step-by-Step Delivery Process"
            description="How we move from initial technical scoping to production-ready deployment."
          />

          <div className="space-y-8 max-w-4xl mx-auto">
            {detailedProcess.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.step} className="bg-white p-6 sm:p-8 space-y-6 shadow-subtle">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-mono font-bold text-primary-blue bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                        {step.step}
                      </span>
                      <div>
                        <h3 className="text-h3 text-xl font-bold text-primary-text">{step.title}</h3>
                        <p className="text-xs text-muted-text font-mono mt-0.5">{step.summary}</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Bullet Details */}
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-secondary-text flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-blue flex-shrink-0 mt-2" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Key Deliverable */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50 p-3 rounded-lg">
                    <span className="font-mono text-muted-text uppercase font-semibold">Key Phase Output:</span>
                    <span className="font-semibold text-primary-text">{step.deliverable}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* What We Need From You Section */}
      <Section variant="soft-blue" id="client-readiness">
        <Container>
          <SectionHeading
            label="Client Readiness"
            title="What We Need From You to Begin"
            description="Successful software projects are a collaborative effort. Here is how you can help us move fast."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientReadiness.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="bg-white border-blue-100/80 p-6 space-y-3 shadow-subtle">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-h3 text-base font-bold">{item.title}</h3>
                  <p className="text-xs text-secondary-text leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to walk through your technical requirements?"
        description="Schedule a technical consultation to discuss your project scope and get a clear milestone roadmap."
        primaryCtaText="Start Technical Discussion"
      />
    </div>
  );
}
