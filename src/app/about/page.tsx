import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ServiceCTA } from "@/components/services/service-cta";
import {
  Code2,
  ShieldCheck,
  Globe2,
  Users,
  Target,
  Layers,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Compass,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "About Hantalyze | Software Engineering & Digital Solutions",
  description:
    "Learn about Hantalyze, a remote-first software development company engineering web platforms, mobile apps, custom software, and AI solutions built around real business needs.",
});

const principles = [
  {
    icon: Target,
    title: "Solve the Actual Problem",
    description:
      "Software should address clear operational or customer friction. We analyze workflow bottlenecks before deciding technology stacks or writing code.",
  },
  {
    icon: Code2,
    title: "Build for Maintainability",
    description:
      "We write strict, modular TypeScript code with clean architecture and clear data constraints so systems remain easily extendable.",
  },
  {
    icon: MessageSquare,
    title: "Communicate Clearly",
    description:
      "No vague estimates or hidden fees. We communicate project scope, technical progress, and risks transparently throughout development.",
  },
  {
    icon: Compass,
    title: "Use Technology With Purpose",
    description:
      "We select frameworks and database tools based on stability and performance requirements rather than adding complexity for trendiness.",
  },
  {
    icon: Layers,
    title: "Validate Before Scaling Complexity",
    description:
      "We build core functional capabilities first, validating system performance against real operational data before adding extraneous features.",
  },
  {
    icon: ShieldCheck,
    title: "Do Not Overpromise",
    description:
      "Technical credibility matters more than aggressive sales pitches. We commit to realistic timelines and milestone deliverables.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "About Us", href: "/about" }]} />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="max-w-3xl space-y-6">
            <Badge variant="blue" className="gap-1">
              <Globe2 className="w-3.5 h-3.5" /> Remote-First Software House
            </Badge>

            <h1 className="text-h1">
              Technology built around real business needs.
            </h1>

            <p className="text-body-lg text-secondary-text leading-relaxed">
              Hantalyze is a remote-first software development and digital solutions company. We combine disciplined software engineering, cross-platform mobile development, custom business software, AI, and automation with transparent communication and practical execution.
            </p>

            <div className="flex flex-wrap gap-4 items-center pt-2">
              <Button href="/contact" variant="primary" size="lg" className="gap-2">
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Company Philosophy & Story */}
      <Section variant="secondary" id="story">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-label text-primary-blue font-semibold">Company Story</span>
              <h2 className="text-h2">Built Lean. Driven by Execution.</h2>
              <p className="text-body text-secondary-text leading-relaxed">
                Hantalyze was founded to bridge the gap between complex software engineering and practical business execution. Too many businesses end up with rigid, over-engineered software or fragile custom tools that break under daily operational use.
              </p>
              <p className="text-body text-secondary-text leading-relaxed">
                We operate lean and founder-led, prioritizing architectural quality, clear data models, and direct technical collaboration. Whether working with growing Pakistani enterprises or international remote clients, we focus on technology that delivers clear operational value.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <Card className="bg-white p-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-primary-text text-base">Direct Technical Collaboration</h3>
                    <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                      Clients communicate directly with the senior engineering leads architecting and building their product.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-white p-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-primary-text text-base">Full Source Code Ownership</h3>
                    <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                      Codebase repository handover terms and IP ownership are defined clearly as part of project agreements.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-white p-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-primary-text text-base">Clear Milestone Commitments</h3>
                    <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                      Structured milestone deliverables with staging previews so you see progress at every step.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Engineering Principles */}
      <Section variant="white" id="principles">
        <Container>
          <SectionHeading
            label="Operating Principles"
            title="Six Principles That Guide Our Work"
            description="Our engineering decisions and client relationships are grounded in practical standards."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <Card key={p.title} hoverable className="bg-white p-6 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-h3 text-lg font-bold mb-2">{p.title}</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Remote-First Section */}
      <Section variant="dark-navy" id="remote-first">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="blue" className="gap-1 bg-blue-500/15 text-blue-300 border-blue-500/20">
              <Globe2 className="w-3.5 h-3.5" /> Digital Collaboration
            </Badge>
            <h2 className="text-h2 text-white">Remote-First by Design</h2>
            <p className="text-body-lg leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Hantalyze operates remotely and collaborates digitally with clients across Pakistan and international markets. By maintaining a remote-first model, we eliminate unnecessary physical office overhead and invest directly into top engineering talent, continuous integration tooling, and responsive communication.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3 font-mono text-xs text-blue-300 font-semibold">
              <span className="bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                Async &amp; Sync Communication
              </span>
              <span className="bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                GitHub &amp; Staging Previews
              </span>
              <span className="bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                Weekly Sprint Reviews
              </span>
            </div>
          </div>
        </Container>
      </Section>

      {/* Founders Section */}
      <Section variant="white" id="founders">
        <Container>
          <SectionHeading
            label="Leadership"
            title="Co-Founders & Engineering Leadership"
            description="Hantalyze is founder-led by engineers dedicated to building practical, resilient software."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {/* Founder 1 */}
            <Card className="bg-slate-50 border-slate-200 p-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-blue text-white font-bold text-xl flex items-center justify-center shadow-card">
                  UA
                </div>
                <div>
                  <h3 className="text-h3 text-xl font-bold text-primary-text">Umar Azam</h3>
                  <p className="text-xs font-mono text-primary-blue font-semibold uppercase">Co-Founder & Technical Lead</p>
                </div>
              </div>
              <p className="text-sm text-secondary-text leading-relaxed">
                Specializes in web application architecture, Next.js/React frontends, strict TypeScript component systems, and full-stack API integration.
              </p>
            </Card>

            {/* Founder 2 */}
            <Card className="bg-slate-50 border-slate-200 p-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-blue text-white font-bold text-xl flex items-center justify-center shadow-card">
                  AH
                </div>
                <div>
                  <h3 className="text-h3 text-xl font-bold text-primary-text">Abdul Hanan</h3>
                  <p className="text-xs font-mono text-primary-blue font-semibold uppercase">Co-Founder & Engineering Lead</p>
                </div>
              </div>
              <p className="text-sm text-secondary-text leading-relaxed">
                Focuses on cross-platform mobile development with React Native, backend database design, custom workflow software, and automation pipelines.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <ServiceCTA
        title="Have a problem worth solving with custom software?"
        description="Tell us about your business goals or workflow challenges. We will evaluate your scope and propose a practical technical roadmap."
        primaryCtaText="Start a Project"
      />
    </div>
  );
}
