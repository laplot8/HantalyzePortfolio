import React from "react";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Target, Code2, Layers, Users } from "lucide-react";

export function WhyHantalyze() {
  const pillars = [
    {
      icon: Target,
      title: "Business-First Engineering",
      description:
        "We analyze your operational workflows and business objectives before deciding technical architecture.",
    },
    {
      icon: Code2,
      title: "Modern Technical Standards",
      description:
        "Engineered with strict TypeScript, clean modular structure, and automated testing for long-term maintainability.",
    },
    {
      icon: Layers,
      title: "Cross-Platform Capabilities",
      description:
        "Whether web applications, native mobile apps, or backend APIs, we deliver cohesive software across environments.",
    },
    {
      icon: Users,
      title: "Direct Technical Communication",
      description:
        "Communicate directly with the senior engineering team building your product with transparent milestone tracking.",
    },
  ];

  return (
    <MotionSection variant="soft-blue">
      <Container>
        <SectionHeading
          label="Why Hantalyze"
          title="Built for the Problem, Not Just the Specification"
          description="We combine technical expertise with operational understanding to build software that creates real business value."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="bg-white space-y-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-primary-text leading-snug">{pillar.title}</h3>
                <p className="text-body text-sm text-secondary-text leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </MotionSection>
  );
}
