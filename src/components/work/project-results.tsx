import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

interface ProjectResultsProps {
  project: ProjectItem;
}

export function ProjectResults({ project }: ProjectResultsProps) {
  if (!project.results || project.results.length === 0) return null;

  return (
    <Section variant="white" id="results">
      <Container className="max-w-4xl">
        <SectionHeading
          label="Target Capabilities"
          title="Factual System Outcomes"
          description="Concrete functional capabilities engineered for this solution architecture."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {project.results.map((res, idx) => (
            <Card key={idx} className="bg-slate-50 border-slate-200 p-6 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-primary-text leading-relaxed">
                {res}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
