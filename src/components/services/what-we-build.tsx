import React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export interface DeliverableItem {
  title: string;
  description: string;
}

interface WhatWeBuildProps {
  title?: string;
  description?: string;
  items: DeliverableItem[];
}

export function WhatWeBuild({
  title = "What We Build",
  description = "Specific, production-grade applications and systems engineered to order.",
  items,
}: WhatWeBuildProps) {
  return (
    <Section variant="white" id="deliverables">
      <Container>
        <SectionHeading
          label="Deliverables"
          title={title}
          description={description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <Card key={idx} hoverable className="bg-white p-6 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-h3 text-base font-bold text-primary-text">{item.title}</h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
