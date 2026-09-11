import React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export interface ProblemItem {
  problem: string;
  impact: string;
  solution: string;
}

interface ProblemsSectionProps {
  title?: string;
  description?: string;
  items: ProblemItem[];
}

export function ProblemsSection({
  title = "Real Business Problems We Solve",
  description = "Software should address specific operational pain points. Here are common challenges we eliminate for our clients.",
  items,
}: ProblemsSectionProps) {
  return (
    <Section variant="secondary" id="problems">
      <Container>
        <SectionHeading
          label="Operational Challenges"
          title={title}
          description={description}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <Card key={idx} className="bg-white flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-amber-600 font-semibold text-xs font-mono uppercase bg-amber-50 px-2.5 py-1 rounded w-max border border-amber-100">
                  <AlertCircle className="w-4 h-4" />
                  <span>Challenge #{idx + 1}</span>
                </div>

                <h3 className="text-h3 text-lg font-bold text-primary-text">{item.problem}</h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  <strong className="text-slate-700 font-medium">Operational Impact:</strong> {item.impact}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase font-semibold text-primary-blue">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Hantalyze Solution</span>
                </div>
                <p className="text-sm font-medium text-primary-text leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
