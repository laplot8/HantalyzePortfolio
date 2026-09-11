import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { ProjectMockup } from "./project-mockup";

interface ProjectGalleryProps {
  project: ProjectItem;
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  if (!project.gallery || project.gallery.length === 0) return null;

  return (
    <Section variant="secondary" id="gallery">
      <Container>
        <SectionHeading
          label="Interface Architecture"
          title="System Screens & Layout Previews"
          description="Visual layout architectures designed for optimal operational clarity and minimal operator friction."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.gallery.map((item, idx) => (
            <Card key={idx} className="bg-white p-6 space-y-4">
              {/* High-Fidelity Interactive Mockup */}
              <ProjectMockup
                slug={project.slug}
                variant="detailed"
                caption={item.caption}
                figureIdx={idx + 1}
              />

              <div className="pt-2 text-center">
                <p className="text-xs font-mono text-slate-600 font-medium">
                  Figure {idx + 1}: {item.caption}
                </p>
                <p className="text-[11px] text-muted-text mt-0.5">
                  Production View &bull; Verified Responsive
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
