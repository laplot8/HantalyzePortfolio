import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/types/project";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, FolderKanban, Monitor, Smartphone, Bot } from "lucide-react";
import { ProjectMockup } from "./project-mockup";

import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  dark?: boolean;
}

export function ProjectCard({ project, dark = false }: ProjectCardProps) {
  const getCategoryIcon = (category: ProjectItem["category"]) => {
    switch (category) {
      case "Mobile App":
        return <Smartphone className={cn("w-4 h-4", dark ? "text-cyan-accent" : "text-primary-blue")} />;
      case "AI & Automation":
        return <Bot className={cn("w-4 h-4", dark ? "text-cyan-accent" : "text-primary-blue")} />;
      default:
        return <Monitor className={cn("w-4 h-4", dark ? "text-cyan-accent" : "text-primary-blue")} />;
    }
  };

  return (
    <Card
      hoverable
      className={cn(
        "flex flex-col justify-between group",
        dark && "bg-white/5 border-white/10 text-white hover:border-blue-400/40"
      )}
    >
      <div>
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-3">
          <Badge
            variant={dark ? "dark" : "blue"}
            className={cn("gap-1", dark && "bg-blue-500/15 text-blue-300 border-blue-500/25")}
          >
            {getCategoryIcon(project.category)}
            <span>{project.category}</span>
          </Badge>
          <span
            className={cn(
              "text-xs font-mono font-medium",
              dark ? "text-emerald-400" : "text-emerald-600"
            )}
          >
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
        <h3
          className={cn(
            "text-h3 text-xl mb-2 transition-colors",
            dark
              ? "text-white group-hover:text-blue-400"
              : "text-primary-text group-hover:text-primary-blue"
          )}
        >
          {project.title}
        </h3>
        <p
          className={cn(
            "text-body text-sm leading-relaxed mb-5",
            dark ? "text-white/60" : "text-secondary-text"
          )}
        >
          {project.summary}
        </p>
      </div>

      <div>
        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={cn(
                "px-2.5 py-0.5 text-xs font-mono rounded-md",
                dark ? "bg-white/10 text-white/70" : "bg-slate-100 text-slate-600"
              )}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Link */}
        <Button
          href={`/work/${project.slug}`}
          variant="secondary"
          className={cn(
            "w-full justify-between font-semibold",
            dark
              ? "bg-white/5 border-white/15 text-white/80 hover:border-blue-400 hover:text-blue-400 hover:bg-white/10"
              : "group-hover:border-primary-blue group-hover:text-primary-blue"
          )}
        >
          <span>Read Technical Case Study</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}
