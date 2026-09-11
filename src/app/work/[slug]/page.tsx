import React from "react";
import { notFound } from "next/navigation";
import { constructMetadata } from "@/lib/metadata";
import { projectsData } from "@/content/projects";
import { ProjectHero } from "@/components/work/project-hero";
import { ProjectOverview } from "@/components/work/project-overview";
import { ProjectFeatures } from "@/components/work/project-features";
import { ProjectChallenges } from "@/components/work/project-challenges";
import { ProjectResults } from "@/components/work/project-results";
import { ProjectGallery } from "@/components/work/project-gallery";
import { ProjectNavigation } from "@/components/work/project-navigation";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps) {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return constructMetadata({ title: "Project Not Found" });
  return constructMetadata({
    title: `${project.title} Case Study`,
    description: project.summary,
  });
}

export default function SingleProjectPage({ params }: ProjectPageProps) {
  const project = projectsData.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
    return null;
  }

  const currentProject = project;

  return (
    <div>
      {/* 01. Hero & Visual Preview Shell */}
      <ProjectHero project={currentProject} />

      {/* 02. Problem, Requirements, Strategy & Solution Overview */}
      <ProjectOverview project={currentProject} />

      {/* 03. Key Features & Engineering Details */}
      <ProjectFeatures project={currentProject} />

      {/* 04. Technical Challenges & Engineering Solutions */}
      <ProjectChallenges project={currentProject} />

      {/* 05. Verified Factual Outcomes */}
      <ProjectResults project={currentProject} />

      {/* 06. Interface Architecture Previews */}
      <ProjectGallery project={currentProject} />

      {/* 07. Prev / Next Navigation, Related Work & Case Study CTA */}
      <ProjectNavigation currentProject={currentProject} />
    </div>
  );
}
