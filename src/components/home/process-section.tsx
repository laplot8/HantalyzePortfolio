import React from "react";
import { processData } from "@/content/process";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ProcessSection() {
  return (
    <MotionSection variant="white" id="process">
      <Container>
        <SectionHeading
          label="Methodology"
          title="A Disciplined, Transparent 6-Step Development Process"
          description="We eliminate ambiguity by combining structured requirements planning with iterative agile engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processData.map((step) => (
            <Card key={step.step} className="flex flex-col justify-between">
              <div>
                <span className="text-2xl font-mono font-bold text-primary-blue mb-3 block">
                  {step.step}
                </span>
                <h3 className="text-h3 text-xl mb-2">{step.title}</h3>
                <p className="text-body text-sm text-secondary-text leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/process" variant="secondary" className="gap-2">
            <span>Explore Complete Engineering Process</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </MotionSection>
  );
}
