import React from "react";
import { ProjectItem } from "@/types/project";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Monitor, Smartphone, Bot } from "lucide-react";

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
          description="Visual layout architectures designed for optimal operational clarity."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.gallery.map((item, idx) => (
            <Card key={idx} className="bg-white p-6 space-y-4">
              {/* Visual Mockup Container */}
              <div className="bg-slate-900 rounded-xl p-6 text-white space-y-3 min-h-[220px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    {item.type === "mobile" ? (
                      <Smartphone className="w-4 h-4 text-cyan-accent" />
                    ) : item.type === "diagram" ? (
                      <Bot className="w-4 h-4 text-cyan-accent" />
                    ) : (
                      <Monitor className="w-4 h-4 text-cyan-accent" />
                    )}
                    <span>{project.slug} &bull; preview-{idx + 1}</span>
                  </div>
                  <span className="text-emerald-400 font-semibold">Production Ready</span>
                </div>

                <div className="py-4 text-center space-y-2">
                  <p className="text-sm font-semibold text-white">{project.shortTitle || project.title}</p>
                  <p className="text-xs font-mono text-slate-400">{item.caption}</p>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between text-[11px] font-mono text-slate-500">
                  <span>Aspect: Responsive</span>
                  <span>UI Verified</span>
                </div>
              </div>

              <p className="text-xs font-mono text-muted-text text-center">
                Figure {idx + 1}: {item.caption}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
