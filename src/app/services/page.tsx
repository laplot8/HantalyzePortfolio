import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { servicesData } from "@/content/services";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceFAQ, FAQItem } from "@/components/services/service-faq";
import { ServiceCTA } from "@/components/services/service-cta";
import { RelatedWorkSection } from "@/components/services/related-work-section";
import {
  Globe,
  Smartphone,
  Cpu,
  Bot,
  TrendingUp,
  ArrowRight,
  Monitor,
  Video,
  ShieldCheck,
  Zap,
  Code2,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Software Engineering & Digital Services",
  description:
    "Explore Hantalyze's primary software engineering services: Web Development, Mobile Apps, Custom Business Software, AI & Automation, and Digital Marketing.",
});

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Bot,
  TrendingUp,
};

const overviewFaqs: FAQItem[] = [
  {
    question: "How does Hantalyze scope and price software projects?",
    answer:
      "We begin with a detailed discovery phase to understand your exact operational requirements. Based on defined deliverables, we provide fixed-scope milestone pricing or dedicated sprint engagements with clear technical specifications.",
  },
  {
    question: "Who owns the source code once a project is finished?",
    answer:
      "Codebase repository handover terms and intellectual property rights are defined clearly as part of project milestone agreements upon final payment.",
  },
  {
    question: "Can Hantalyze integrate software into our existing tools?",
    answer:
      "Yes. We engineer REST APIs, database connectors, and third-party webhook integrations to seamlessly connect new custom applications or AI bots into your existing business software stack.",
  },
  {
    question: "Do you offer post-launch technical support and maintenance?",
    answer:
      "Yes. We provide ongoing technical maintenance, security updates, server monitoring, and feature enhancements under structured service level agreements.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Services", href: "/services" }]} />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="max-w-3xl">
            <Badge variant="blue" className="mb-4">
              Full-Lifecycle Engineering
            </Badge>
            <h1 className="text-h1 mb-6">
              Technology services built around your business.
            </h1>
            <p className="text-body-lg text-secondary-text mb-8 leading-relaxed">
              Hantalyze designs and develops web platforms, mobile applications, custom business software, AI-powered solutions, and digital growth systems based on real operational needs.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button href="/contact" variant="primary" size="lg" className="gap-2">
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                View Our Work
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Primary Services Grid */}
      <Section variant="dark-navy" id="primary-services">
        <Container>
          <SectionHeading
            label="Core Services"
            title="Primary Software & Digital Offerings"
            description="Explore our five core engineering discipline areas tailored to solve specific business workflow challenges."
            dark
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <Card
                  key={service.slug}
                  hoverable
                  className="bg-white/5 border-white/10 text-white flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-primary-blue group-hover:text-white transition-colors duration-200">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-h3 text-xl mb-3 text-white">{service.title}</h3>
                    <p className="text-body text-sm text-white/55 mb-6 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                      <h4 className="text-xs font-mono uppercase text-white/30 font-semibold">
                        Key Capabilities
                      </h4>
                      <ul className="space-y-1.5">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap.title}
                            className="text-xs text-white/50 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                            <span>{cap.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono bg-white/10 text-white/50 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button
                      href={`/services/${service.slug}`}
                      variant="secondary"
                      className="w-full justify-between border-white/15 text-white/70 hover:border-blue-400 hover:text-blue-400"
                    >
                      <span>Explore Service Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Supporting Capabilities (Visually Secondary) */}
      <Section variant="white" id="supporting-capabilities">
        <Container>
          <SectionHeading
            label="Additional Support"
            title="Supporting Technical & Creative Capabilities"
            description="Secondary technical offerings provided to complement core software engineering projects."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <Card className="bg-slate-50 border-slate-200 flex items-start gap-4 p-6">
              <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0">
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-h3 text-lg mb-1">Desktop Applications</h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  Cross-platform desktop tool builds engineered for heavy local processing, workstation utilities, or offline business operations.
                </p>
              </div>
            </Card>

            <Card className="bg-slate-50 border-slate-200 flex items-start gap-4 p-6">
              <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0">
                <Video className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-h3 text-lg mb-1">Video Editing & Creative Support</h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  Product demo video editing, visual walkthrough creation, and graphic asset support to assist product launches and marketing campaigns.
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Engagement & Delivery Model */}
      <Section variant="soft-blue">
        <Container>
          <SectionHeading
            label="How We Work"
            title="Transparent Engagement & Delivery Models"
            description="Choose the collaboration structure that fits your project scope, budget, and business timeline."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white">
              <ShieldCheck className="w-8 h-8 text-primary-blue mb-4" />
              <h3 className="text-h3 text-xl mb-2">Fixed-Scope Milestones</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Ideal for well-defined software projects. We lock in technical requirements, milestone deliverables, timeline, and budget.
              </p>
            </Card>

            <Card className="bg-white">
              <Zap className="w-8 h-8 text-primary-blue mb-4" />
              <h3 className="text-h3 text-xl mb-2">Dedicated Engineering Sprints</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Flexible agile development sprints for growing web applications, mobile platforms, or evolving business software features.
              </p>
            </Card>

            <Card className="bg-white">
              <Code2 className="w-8 h-8 text-primary-blue mb-4" />
              <h3 className="text-h3 text-xl mb-2">Technical Advisory & Scoping</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Architecture review, technical requirements definition, and database design before launching full-scale development.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Relevant Work */}
      <RelatedWorkSection />

      {/* FAQ Section */}
      <ServiceFAQ items={overviewFaqs} />

      {/* Final CTA */}
      <ServiceCTA />
    </div>
  );
}
