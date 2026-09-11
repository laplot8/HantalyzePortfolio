import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Cpu } from "lucide-react";

interface ProjectFeaturesProps {
  project: ProjectItem;
}

export function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const hasFeatures = project.features && project.features.length > 0;
  const hasEngineering = project.engineeringDetails && project.engineeringDetails.length > 0;

  if (!hasFeatures && !hasEngineering) return null;

  return (
    <Section variant="white" id="features">
      <Container>
        {hasFeatures && (
          <div className="mb-14">
            <SectionHeading
              label="System Capabilities"
              title="Key Platform Features"
              description="Core application features engineered to fulfill client operational requirements."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.features?.map((feature, idx) => (
                <Card key={idx} hoverable className="bg-white p-6 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-h3 text-base font-bold text-primary-text">{feature.title}</h3>
                  <p className="text-sm text-secondary-text leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {hasEngineering && (
          <div>
            <SectionHeading
              label="Architecture"
              title="Technical & Engineering Details"
              description="Behind-the-scenes engineering decisions supporting security, performance, and data integrity."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.engineeringDetails?.map((detail, idx) => (
                <Card key={idx} className="bg-slate-50 border-slate-200 p-6 space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center font-bold">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-h3 text-base font-bold text-primary-text">{detail.title}</h3>
                  <p className="text-sm text-secondary-text leading-relaxed">
                    {detail.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
