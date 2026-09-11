import React from "react";
import { servicesData } from "@/content/services";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Smartphone, Cpu, Bot, TrendingUp } from "lucide-react";

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Bot,
  TrendingUp,
};

export function ServicesSection() {
  return (
    <MotionSection variant="secondary" id="services">
      <Container>
        <SectionHeading
          label="Core Offerings"
          title="From Idea to Production-Ready Software"
          description="We deliver full-lifecycle engineering services designed around concrete business operations and measurable outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <Card
                key={service.slug}
                hoverable
                className="flex flex-col justify-between group transition-all duration-200"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary-blue flex items-center justify-center mb-6 group-hover:bg-primary-blue group-hover:text-white transition-colors duration-200">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-h3 text-xl mb-3">{service.title}</h3>
                  <p className="text-body text-sm leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono bg-slate-100 text-slate-600 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Button
                    href={`/services/${service.slug}`}
                    variant="link"
                    className="gap-1 font-semibold group-hover:text-bright-blue"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </MotionSection>
  );
}
