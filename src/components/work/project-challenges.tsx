import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface ProjectChallengesProps {
  project: ProjectItem;
}

export function ProjectChallenges({ project }: ProjectChallengesProps) {
  if (!project.challenges || project.challenges.length === 0) return null;

  return (
    <Section variant="secondary" id="challenges">
      <Container>
        <SectionHeading
          label="Engineering Roadblocks"
          title="Technical Challenges & Solutions"
          description="How our senior engineering team overcame technical constraints during development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.challenges.map((c, idx) => (
            <Card key={idx} className="bg-white space-y-4 p-6 sm:p-8">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase text-amber-600 bg-amber-50 px-2.5 py-1 rounded w-max border border-amber-100">
                  <AlertCircle className="w-4 h-4" />
                  <span>Technical Challenge #{idx + 1}</span>
                </div>
                <p className="text-sm font-semibold text-primary-text leading-relaxed">
                  {c.challenge}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Engineering Solution</span>
                </div>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {c.solution}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
