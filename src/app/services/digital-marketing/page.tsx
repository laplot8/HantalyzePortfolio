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
import { TrendingUp, ArrowRight, Target, Search, BarChart3, AlertCircle } from "lucide-react";

export const metadata = constructMetadata({
  title: "Digital Marketing & Growth Services | Technical SEO & Ads",
  description:
    "Hantalyze delivers targeted digital marketing campaigns, Meta Ads, Google Ads, technical SEO, and conversion landing pages to drive qualified business inquiries.",
});

const marketingProblems: ProblemItem[] = [
  {
    problem: "Wasted Advertising Spend",
    impact: "Running un-targeted digital ads without proper tracking leads to high cost-per-click and unqualified inquiries.",
    solution: "We structure Meta and Google advertising campaigns with strict demographic, keyword, and retargeting filters.",
  },
  {
    problem: "Poor Website Conversion Rates",
    impact: "Getting visitors to your website is useless if slow load times or confusing layouts cause them to leave without inquiring.",
    solution: "We pair digital marketing with custom high-speed landing pages optimized specifically for conversion clarity.",
  },
  {
    problem: "Low Search Engine Indexability",
    impact: "Websites with technical SEO errors, missing schema metadata, or slow performance fail to rank on Google search.",
    solution: "We conduct technical SEO audits and optimize web architecture, site speed, metadata tags, and search indexation.",
  },
];

const marketingDeliverables: DeliverableItem[] = [
  {
    title: "Meta Ads (Facebook & Instagram)",
    description: "Targeted social media ad campaigns designed to reach your specific ideal customer audience.",
  },
  {
    title: "Google Search & Display Ads",
    description: "Intent-based search advertising capturing prospective clients actively searching for your services.",
  },
  {
    title: "Technical SEO & Speed Optimization",
    description: "On-page search engine optimization, meta tags architecture, site speed tuning, and indexing.",
  },
  {
    title: "High-Conversion Landing Pages",
    description: "Custom-built, fast-loading web landing pages designed specifically to capture project inquiries.",
  },
];

const marketingFaqs: FAQItem[] = [
  {
    question: "Which digital advertising platforms do you manage?",
    answer:
      "We focus on Meta Ads (Facebook & Instagram) and Google Ads (Search & Display), matching platform selection to whether your target audience is intent-driven (Search) or demographic-driven (Social).",
  },
  {
    question: "Do you guarantee specific lead numbers or sales results?",
    answer:
      "No transparent marketing agency can guarantee exact lead numbers or ROAS. Campaign performance depends on factors including your offer, market demand, budget, creative assets, competition, and post-click sales process. We focus on structured audience targeting, clear ad copy, and high-conversion landing page design.",
  },
  {
    question: "Can you build dedicated landing pages for our campaigns?",
    answer:
      "Yes. Because Hantalyze is a full-stack software company, we build custom, lightning-fast Next.js landing pages tailored specifically to your campaign offers rather than relying on slow website builders.",
  },
  {
    question: "What is the difference between Technical SEO and Digital Marketing?",
    answer:
      "Technical SEO focuses on your website's technical health, speed, code structure, and search engine indexability for organic traffic. Digital marketing focuses on paid advertising campaigns designed for immediate targeted traffic.",
  },
];

export default function DigitalMarketingPage() {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Services", href: "/services" },
          { label: "Digital Marketing", href: "/services/digital-marketing" },
        ]}
      />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="blue" className="gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Technical Growth & Marketing
              </Badge>

              <h1 className="text-h1">
                Digital campaigns focused on reaching the right audience.
              </h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                Hantalyze provides targeted digital marketing campaigns, Meta Ads, Google Ads, technical SEO, and conversion-optimized landing pages to help businesses acquire qualified inquiries.
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-secondary-text flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Realist Standard:</strong> Campaign performance depends on offer clarity, market demand, ad budget, competitive landscape, and conversion experience.
                </span>
              </div>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Discuss Growth Campaign</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  All Engineering Services
                </Button>
              </div>
            </div>

            {/* Custom Visual: Growth Funnel Visual Composition */}
            <div className="lg:col-span-5">
              <Card className="bg-slate-50 border-slate-200 p-6 space-y-4 shadow-elevated">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary-blue" />
                    <span className="text-xs font-mono font-bold text-primary-text">Targeted Growth Campaign</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded border border-blue-100 font-semibold">
                    Meta & Google
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Targeted Audience Capture</span>
                    </div>
                    <span className="font-mono text-muted-text">Meta / Google Ads</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Technical SEO & Speed</span>
                    </div>
                    <span className="font-mono text-muted-text">Core Web Vitals</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Conversion Landing Page</span>
                    </div>
                    <span className="font-mono text-emerald-600 font-semibold">Inquiries</span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-center text-muted-text border-t border-slate-200">
                  Data-Driven Tracking • Conversion-Focused UI
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problems We Solve */}
      <ProblemsSection items={marketingProblems} />

      {/* What We Build */}
      <WhatWeBuild items={marketingDeliverables} />

      {/* Capabilities */}
      <Section variant="secondary" id="capabilities">
        <Container>
          <SectionHeading
            label="Capabilities"
            title="Digital Marketing Capabilities"
            description="We bridge software engineering with digital acquisition to maximize campaign clarity."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white space-y-3">
              <Target className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Audience & Demographic Targeting</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Structuring Facebook, Instagram, and Google ad groups around verified buyer personas and search keywords.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <Search className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Technical SEO Optimization</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Optimizing metadata, canonical tags, site architecture, XML sitemaps, and page speeds for Google indexing.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <BarChart3 className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Conversion Rate Optimization</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Designing clear call-to-action flows, trust signals, and responsive forms to turn clicks into genuine leads.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Technologies & Platforms */}
      <Section variant="white" id="technologies">
        <Container className="text-center">
          <SectionHeading
            label="Platforms"
            title="Platforms & Tools We Utilize"
            description="Proven tools for advertising management and search engine performance."
            align="center"
          />

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-8">
            {["Meta Ads Manager", "Google Ads (Search & Display)", "Technical SEO", "Google Search Console", "Google Analytics", "Conversion Landing Pages"].map((tech) => (
              <Badge key={tech} variant="blue" className="text-sm py-1.5 px-4 font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related Work */}
      <RelatedWorkSection category="Digital Growth" />

      {/* FAQ */}
      <ServiceFAQ items={marketingFaqs} />

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to launch a targeted growth campaign?"
        description="Contact our team to discuss your business goals and marketing campaign setup."
        primaryCtaText="Start Marketing Campaign"
      />
    </div>
  );
}
