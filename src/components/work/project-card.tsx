import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/types/project";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, FolderKanban, Monitor, Smartphone, Bot } from "lucide-react";
import { ProjectMockup } from "./project-mockup";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const getCategoryIcon = (category: ProjectItem["category"]) => {
    switch (category) {
      case "Mobile App":
        return <Smartphone className="w-4 h-4 text-primary-blue" />;
      case "AI & Automation":
        return <Bot className="w-4 h-4 text-primary-blue" />;
      default:
        return <Monitor className="w-4 h-4 text-primary-blue" />;
    }
  };

  return (
    <Card hoverable className="flex flex-col justify-between group">
      <div>
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant="blue" className="gap-1">
            {getCategoryIcon(project.category)}
            <span>{project.category}</span>
          </Badge>
          <span className="text-xs font-mono text-emerald-600 font-medium">
            Active System
          </span>
        </div>

        {/* High-Fidelity UI Mockup Component */}
        <div className="mb-4 overflow-hidden rounded-xl">
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
            <ProjectMockup slug={project.slug} variant="card" />
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="text-h3 text-xl mb-2 group-hover:text-primary-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-body text-sm text-secondary-text leading-relaxed mb-5">
          {project.summary}
        </p>
      </div>

      <div>
        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-xs font-mono bg-slate-100 text-slate-600 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Link */}
        <Button
          href={`/work/${project.slug}`}
          variant="secondary"
          className="w-full justify-between group-hover:border-primary-blue group-hover:text-primary-blue font-semibold"
        >
          <span>Read Technical Case Study</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}
