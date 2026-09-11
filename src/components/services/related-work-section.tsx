import React from "react";
import { projectsData } from "@/content/projects";
import { ProjectItem } from "@/types/project";
import { ProjectCard } from "@/components/work/project-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

interface RelatedWorkSectionProps {
  category?: ProjectItem["category"];
  title?: string;
  description?: string;
}

export function RelatedWorkSection({
  category,
  title = "Related Engineering Work",
  description = "Review relevant technical project case studies and architectural implementations.",
}: RelatedWorkSectionProps) {
  let projects = projectsData;
  if (category) {
    const matching = projectsData.filter((p) => p.category === category);
    if (matching.length > 0) {
      projects = matching;
    }
  }

  const displayedProjects = projects.slice(0, 3);

  if (displayedProjects.length === 0) return null;

  return (
    <Section variant="white" id="related-work">
      <Container>
        <SectionHeading
          label="Case Studies"
          title={title}
          description={description}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
