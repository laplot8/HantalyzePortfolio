import React from "react";
import { projectsData } from "@/content/projects";
import { ProjectCard } from "@/components/work/project-card";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FeaturedWork() {
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <MotionSection variant="white" id="work">
      <Container>
        <SectionHeading
          label="Engineering Case Studies"
          title="Selected Work, Explained Beyond the Screenshots"
          description="Explore real engineering solutions structured around concrete business requirements and technical challenges."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/work" variant="primary" size="lg" className="gap-2">
            <span>Explore All Work & Case Studies</span>
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </Container>
    </MotionSection>
  );
}
