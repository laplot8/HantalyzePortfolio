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
import { Bot, ArrowRight, ShieldCheck, Database, Cpu, MessageSquare, Workflow, CheckCircle2 } from "lucide-react";

export const metadata = constructMetadata({
  title: "AI & Automation Services | Chatbots & LLM Integrations",
  description:
    "Hantalyze integrates practical AI and workflow automation into business operations, knowledge assistants, customer support bots, and LLM API integrations.",
});

const aiProblems: ProblemItem[] = [
  {
    problem: "High Volume of Repetitive Customer Queries",
    impact: "Support staff waste hours answering basic pricing, service, or status questions instead of dealing with high-priority accounts.",
    solution: "We build context-aware AI support assistants trained on your verified business FAQs and documentation to answer routine inquiries 24/7.",
  },
  {
    problem: "Fragmented Internal Knowledge Bases",
    impact: "Employees spend valuable time searching through long PDF manuals, internal docs, and scattered files to find operational answers.",
    solution: "We index internal documents into a secure business knowledge assistant that instantly delivers accurate citations to your team.",
  },
  {
    problem: "Manual Data Entry & Document Extraction",
    impact: "Processing invoices, incoming forms, or unstructured customer text requires tedious manual copy-pasting.",
    solution: "We engineer automated AI data pipelines that extract, validate, and post structured records directly into your CRM or database.",
  },
];

const aiDeliverables: DeliverableItem[] = [
  {
    title: "Context-Aware Website Chatbots",
    description: "Intelligent conversational bots embedded on your website trained on your specific services and offerings.",
  },
  {
    title: "Internal Business Knowledge Assistants",
    description: "Private AI search engines allowing employees to query company manuals, policies, and project records instantly.",
  },
  {
    title: "API-driven LLM Integrations",
    description: "Seamless integration of OpenAI, Claude, or open-source LLM endpoints directly into your existing software apps.",
  },
  {
    title: "Automated Data & Webhook Pipelines",
    description: "Trigger-based automation workflows connecting lead capture forms to AI processing and CRM dispatch.",
  },
];

const aiFaqs: FAQItem[] = [
  {
    question: "Does every business need AI?",
    answer:
      "No. We recommend AI only when it improves a real workflow, customer experience, or operational task. If a traditional database query or simple form solves the problem more reliably, we recommend the simpler solution.",
  },
  {
    question: "Can you create an AI assistant using our specific company documentation?",
    answer:
      "Yes. We index your verified website content, product catalogs, service FAQs, or operational PDFs into a custom knowledge layer (RAG pipeline) so the AI assistant responds accurately using only your official information.",
  },
  {
    question: "Can an AI bot be integrated into our existing website or software?",
    answer:
      "Yes. We can embed AI assistants as responsive chat widgets on Next.js/React websites, mobile apps, or internal Slack and WhatsApp channels via webhooks and REST APIs.",
  },
  {
    question: "How is business data privacy handled with LLM integrations?",
    answer:
      "We implement strict data isolation and enterprise API privacy controls. Your proprietary business documentation is not used to train public AI models, and access is restricted using secure API credentials.",
  },
];

export default function AIAutomationPage() {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Services", href: "/services" },
          { label: "AI & Automation", href: "/services/ai-automation" },
        ]}
      />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="blue" className="gap-1">
                <Bot className="w-3.5 h-3.5" /> Practical AI & Automation
              </Badge>

              <h1 className="text-h1">
                AI and automation where they create real value.
              </h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                Hantalyze integrates AI into useful business workflows — from customer-support assistants and knowledge systems to automated internal processes and AI-powered application features.
              </p>

              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl text-xs font-mono text-primary-text flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary-blue flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Our Principle:</strong> We recommend AI only when it improves a real workflow, customer experience, or operational task.
                </span>
              </div>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Discuss AI Automation</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/work" variant="secondary" size="lg">
                  View AI Case Studies
                </Button>
              </div>
            </div>

            {/* Custom Visual: Knowledge -> AI -> Action Workflow Visual */}
            <div className="lg:col-span-5">
              <Card className="bg-slate-50 border-slate-200 p-6 space-y-4 shadow-elevated">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-primary-blue" />
                    <span className="text-xs font-mono font-bold text-primary-text">Business Knowledge Bot</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded border border-blue-100 font-semibold">
                    RAG Pipeline
                  </span>
                </div>

                {/* Workflow Cards */}
                <div className="space-y-2.5 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200 flex items-center gap-2.5">
                    <Database className="w-4 h-4 text-primary-blue flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-primary-text">1. Company Docs & FAQs</span>
                      <p className="text-[11px] text-muted-text">Verified business information layer</p>
                    </div>
                  </div>

                  <div className="flex justify-center text-primary-blue py-0.5">
                    <Workflow className="w-3.5 h-3.5" />
                  </div>

                  <div className="bg-white p-2.5 rounded-lg border border-blue-100 flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-primary-blue flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-primary-text">2. LLM Engine (OpenAI/Claude)</span>
                      <p className="text-[11px] text-muted-text">Contextual reasoning & search</p>
                    </div>
                  </div>

                  <div className="flex justify-center text-primary-blue py-0.5">
                    <Workflow className="w-3.5 h-3.5" />
                  </div>

                  <div className="bg-slate-900 text-white p-2.5 rounded-lg flex items-center gap-2.5">
                    <MessageSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-white">3. Customer / Staff Interface</span>
                      <p className="text-[11px] text-slate-300">24/7 precise answers & action dispatch</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-center text-muted-text border-t border-slate-200">
                  Strict Data Privacy Controls • Zero Model Hallucination Guards
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problems We Solve */}
      <ProblemsSection items={aiProblems} />

      {/* What We Build */}
      <WhatWeBuild items={aiDeliverables} />

      {/* Core AI Capabilities */}
      <Section variant="secondary" id="capabilities">
        <Container>
          <SectionHeading
            label="Capabilities"
            title="Practical AI Technical Capabilities"
            description="Proven AI tools engineered for stability, speed, and strict business data privacy."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white space-y-3">
              <ShieldCheck className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Enterprise Privacy Controls</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Secure API implementations ensuring proprietary company documents are never shared or trained publicly.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <Database className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Knowledge Retrieval (RAG)</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Indexing unstructured PDFs, spreadsheets, and website pages into structured vector data for precise retrieval.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <Workflow className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Webhook Action Automation</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Connecting AI assistants to external REST endpoints to trigger emails, update CRMs, or create service tickets.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Technologies */}
      <Section variant="white" id="technologies">
        <Container className="text-center">
          <SectionHeading
            label="AI Technologies"
            title="AI Frameworks & LLM Stack"
            description="Realistic AI integration tools chosen for uptime and precision."
            align="center"
          />

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-8">
            {["LLM APIs (OpenAI / Claude)", "TypeScript", "Python", "Vector Databases", "REST & Webhook Pipelines", "Node.js", "Custom Chat Widgets"].map((tech) => (
              <Badge key={tech} variant="blue" className="text-sm py-1.5 px-4 font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related Work */}
      <RelatedWorkSection category="AI & Automation" />

      {/* FAQ */}
      <ServiceFAQ items={aiFaqs} />

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to add practical AI to your business operations?"
        description="Let's evaluate your company documentation and workflow automation goals."
        primaryCtaText="Explore AI Consultation"
      />
    </div>
  );
}
