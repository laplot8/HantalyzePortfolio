import React from "react";
import { technologiesData } from "@/content/technologies";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

export function TechnologySection() {
  return (
    <MotionSection variant="secondary">
      <Container>
        <SectionHeading
          label="Tech Stack"
          title="Modern Technology. Chosen with Purpose."
          description="We select battle-tested engineering tools chosen for security, performance, long-term maintainability, and scalability."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {technologiesData.map((cat) => (
            <Card key={cat.title} className="p-6 bg-white flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-muted-text font-semibold mb-4 border-b border-border pb-2">
                  {cat.title}
                </h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="text-sm font-medium text-primary-text flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-blue flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </MotionSection>
  );
}
