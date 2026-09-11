import React from "react";
import { ProjectItem } from "@/types/project";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Smartphone, Bot, Database, Workflow } from "lucide-react";

interface ProjectHeroProps {
  project: ProjectItem;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Work", href: "/work" },
          { label: project.title, href: `/work/${project.slug}` },
        ]}
      />

      <Section variant="white" spacing="large" className="pt-8 sm:pt-12 lg:pt-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Hero Information */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2 items-center">
                <Badge variant="blue">{project.category}</Badge>
                {project.year && <Badge variant="secondary">{project.year}</Badge>}
              </div>

              <h1 className="text-h1">{project.title}</h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                {project.description || project.summary}
              </p>

              {/* Tech Stack Pills */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 items-center pt-4">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Start Similar Project</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/work" variant="secondary" size="lg" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Selected Work</span>
                </Button>
              </div>
            </div>

            {/* Right Column: Custom Lightweight Device Preview Frame */}
            <div className="lg:col-span-5">
              {project.category === "Mobile App" ? (
                /* Mobile Phone UI Frame */
                <div className="max-w-xs mx-auto bg-slate-900 rounded-[36px] p-4 shadow-2xl border-4 border-slate-700">
                  <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-4" />
                  <div className="bg-white rounded-[24px] p-5 space-y-4 text-slate-800">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-primary-blue" />
                        <span className="font-bold text-xs">{project.shortTitle || "Mobile App"}</span>
                      </div>
                      <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded font-semibold">iOS/Android</span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <span className="font-semibold text-slate-800">Offline SQLite Store</span>
                        <p className="text-[11px] text-slate-500">Uninterrupted field data entry</p>
                      </div>

                      <div className="bg-blue-50/70 p-2.5 rounded-lg border border-blue-100">
                        <span className="font-semibold text-primary-blue">Auto Sync Pipeline</span>
                        <p className="text-[11px] text-slate-600">Background API upload handler</p>
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center gap-2 text-[11px] text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>Camera & GPS Geotag Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : project.category === "AI & Automation" ? (
                /* AI RAG Diagram Frame */
                <div className="bg-slate-900 rounded-card p-6 text-white space-y-4 shadow-2xl border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-cyan-accent" />
                      <span>RAG Assistant Engine</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">Active Bot</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="bg-slate-800 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-slate-300 font-mono">1. Vector Embeddings</span>
                      <Database className="w-4 h-4 text-cyan-accent" />
                    </div>

                    <div className="flex justify-center text-cyan-accent">
                      <Workflow className="w-4 h-4" />
                    </div>

                    <div className="bg-slate-800 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-slate-300 font-mono">2. Contextual LLM Reasoning</span>
                      <Code2 className="w-4 h-4 text-cyan-accent" />
                    </div>

                    <div className="flex justify-center text-cyan-accent">
                      <Workflow className="w-4 h-4" />
                    </div>

                    <div className="bg-primary-blue p-3 rounded-lg text-white font-semibold flex items-center justify-between">
                      <span>3. CRM Lead Qualification</span>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              ) : (
                /* Desktop Browser UI Frame */
                <div className="bg-white border border-border rounded-card p-5 shadow-elevated space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="font-mono text-muted-text">{project.slug}.hantalyze.internal</span>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-blue-50 text-primary-blue rounded border border-blue-100 font-semibold">
                      Production Web App
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                      <span className="font-semibold text-primary-text">Operational Database</span>
                      <span className="font-mono text-emerald-600 font-semibold">Synced</span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                      <span className="font-semibold text-primary-text">Role Permissions (RBAC)</span>
                      <span className="font-mono text-primary-blue font-semibold">Active</span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-between items-center">
                      <span className="font-semibold text-primary-text">Real-Time Executive View</span>
                      <span className="font-mono text-slate-600">Sub-second</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
