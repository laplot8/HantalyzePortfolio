import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/types/project";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, FolderKanban, Monitor, Smartphone, Bot } from "lucide-react";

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
    <Card hoverable className="bg-white flex flex-col justify-between group">
      <div>
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-4">
          <Badge variant="blue" className="gap-1">
            {getCategoryIcon(project.category)}
            <span>{project.category}</span>
          </Badge>
          <FolderKanban className="w-4 h-4 text-slate-400 group-hover:text-primary-blue transition-colors" />
        </div>

        {/* Visual UI Frame Preview Placeholder */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5 group-hover:border-blue-200 transition-colors">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pb-2 border-b border-slate-200">
            <span className="truncate">{project.slug}</span>
            <span className="text-primary-blue font-semibold">Architecture Blueprint</span>
          </div>
          <div className="pt-3 pb-1 text-center">
            <p className="text-xs font-semibold text-primary-text line-clamp-1">{project.shortTitle || project.title}</p>
            <p className="text-[11px] text-muted-text mt-0.5">{project.technologies.slice(0, 3).join(" • ")}</p>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="text-h3 text-xl mb-3 group-hover:text-primary-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-body text-sm text-secondary-text leading-relaxed mb-6">
          {project.summary}
        </p>
      </div>

      <div>
        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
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
          className="w-full justify-between group-hover:border-primary-blue group-hover:text-primary-blue"
        >
          <span>Read Technical Case Study</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}
