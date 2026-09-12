"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/types/project";
import { projectsData } from "@/content/projects";
import { ProjectCard } from "@/components/work/project-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Code2, ShieldCheck, Target, ArrowRight } from "lucide-react";

export function WorkClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Custom Software",
    "Mobile App",
    "AI & Automation",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Category Filter Bar & Project Grid */}
      <Section variant="dark-navy" id="projects-grid">
        <Container>
          <SectionHeading
            label="Engineering Case Blueprints"
            title="Projects & Solution Architecture Blueprints"
            description="Explore our technical project approaches, requirements analysis, and system architecture blueprints."
            dark
          />

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-mono font-semibold rounded-full transition-all duration-150 border ${
                    isActive
                      ? "bg-primary-blue text-white border-primary-blue"
                      : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid of Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} dark />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12 bg-white/5 rounded-card border border-white/10">
              <p className="text-body text-white/40">
                No case studies currently listed under this category.
              </p>
            </div>
          )}
        </Container>
      </Section>

      {/* Engineering Philosophy Section */}
      <Section variant="white" id="philosophy">
        <Container>
          <SectionHeading
            label="Engineering Philosophy"
            title="How We Approach Every Software System"
            description="We prioritize technical rigor, operational understanding, and factual transparency in every client build."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-50 border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-h3 text-lg font-bold">Operational Context First</h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                We study your actual team operations and data flows before recommending architecture or database schemas.
              </p>
            </Card>

            <Card className="bg-slate-50 border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-h3 text-lg font-bold">Strict Technical Standards</h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                Modular TypeScript, strict database constraints, clean middleware, and automated test checks ensure stability.
              </p>
            </Card>

            <Card className="bg-slate-50 border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-h3 text-lg font-bold">Factual Outcomes Only</h3>
              <p className="text-sm text-secondary-text leading-relaxed">
                We evaluate software by its technical functionality, reliability, and security rather than exaggerated marketing claims.
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
