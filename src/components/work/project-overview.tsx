import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Target, Code2 } from "lucide-react";

interface ProjectOverviewProps {
  project: ProjectItem;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <Section variant="secondary" id="overview">
      <Container className="max-w-4xl space-y-8">
        {/* 01. Problem Definition */}
        <Card className="bg-white space-y-3">
          <div className="flex items-center gap-2 text-amber-600 font-mono text-xs font-semibold uppercase bg-amber-50 px-2.5 py-1 rounded w-max border border-amber-100">
            <AlertCircle className="w-4 h-4" />
            <span>01. Problem Definition</span>
          </div>
          <h2 className="text-h3 text-xl font-bold text-primary-text">Operational Challenge</h2>
          <p className="text-body text-secondary-text leading-relaxed">
            {project.problem}
          </p>
        </Card>

        {/* 02. System Requirements */}
        <Card className="bg-white space-y-4">
          <div className="flex items-center gap-2 text-primary-blue font-mono text-xs font-semibold uppercase bg-blue-50 px-2.5 py-1 rounded w-max border border-blue-100">
            <CheckCircle2 className="w-4 h-4" />
            <span>02. Technical Requirements</span>
          </div>
          <h2 className="text-h3 text-xl font-bold text-primary-text">Core Requirements Scope</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {project.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-secondary-text bg-slate-50 p-3 rounded-lg border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-primary-blue flex-shrink-0 mt-0.5" />
                <span className="font-medium text-primary-text">{req}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* 03. Engineering Approach */}
        <Card className="bg-white space-y-3">
          <div className="flex items-center gap-2 text-primary-blue font-mono text-xs font-semibold uppercase bg-blue-50 px-2.5 py-1 rounded w-max border border-blue-100">
            <Target className="w-4 h-4" />
            <span>03. Engineering Strategy</span>
          </div>
          <h2 className="text-h3 text-xl font-bold text-primary-text">Our Implementation Approach</h2>
          <p className="text-body text-secondary-text leading-relaxed">
            {project.approach}
          </p>
        </Card>

        {/* 04. Delivered Solution */}
        <Card className="bg-white space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 font-mono text-xs font-semibold uppercase bg-emerald-50 px-2.5 py-1 rounded w-max border border-emerald-100">
            <Code2 className="w-4 h-4" />
            <span>04. Final Solution</span>
          </div>
          <h2 className="text-h3 text-xl font-bold text-primary-text">Delivered System & Architecture</h2>
          <p className="text-body text-secondary-text leading-relaxed">
            {project.solution}
          </p>
        </Card>
      </Container>
    </Section>
  );
}
