import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/types/project";
import { projectsData } from "@/content/projects";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/work/project-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ArrowLeft, ArrowRight, Mail, Phone, MessageSquare } from "lucide-react";

interface ProjectNavigationProps {
  currentProject: ProjectItem;
}

export function ProjectNavigation({ currentProject }: ProjectNavigationProps) {
  const currentIndex = projectsData.findIndex((p) => p.slug === currentProject.slug);
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  const relatedProjects = projectsData.filter((p) => p.slug !== currentProject.slug).slice(0, 2);

  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hantalyze, I read your case study on ${currentProject.title} and would like to discuss a similar project.`
  )}`;

  return (
    <>
      {/* Prev / Next Pagination Bar */}
      <div className="bg-secondary-bg border-t border-b border-border py-6">
        <Container className="max-w-4xl flex items-center justify-between gap-4 text-sm">
          {prevProject ? (
            <Link
              href={`/work/${prevProject.slug}`}
              className="flex items-center gap-2 text-secondary-text hover:text-primary-blue transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                <strong className="block text-xs font-mono uppercase text-muted-text">Previous Case</strong>
                {prevProject.shortTitle || prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="flex items-center gap-2 text-right text-secondary-text hover:text-primary-blue transition-colors font-medium"
            >
              <span>
                <strong className="block text-xs font-mono uppercase text-muted-text">Next Case</strong>
                {nextProject.shortTitle || nextProject.title}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <div />
          )}
        </Container>
      </div>

      {/* Related Projects Section */}
      {relatedProjects.length > 0 && (
        <Section variant="white" id="related-projects">
          <Container>
            <SectionHeading
              label="More Case Studies"
              title="Explore Other Engineering Case Studies"
              description="Review technical solutions built across mobile, web, and custom business software."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Case Study Specific CTA */}
      <Section variant="navy" spacing="large" className="relative overflow-hidden">
        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-h2 text-white mb-4">
            Have a similar operational problem to solve?
          </h2>
          <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tell us how your current workflow works and what system capabilities you need. We will evaluate your requirements and map out a practical engineering scope.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Button href="/contact" variant="white" size="lg" className="gap-2 font-semibold">
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5" />
            </Button>

            <Button
              href={whatsappUrl}
              external
              variant="secondary"
              size="lg"
              className="bg-transparent text-white border-slate-700 hover:bg-slate-800 gap-2"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>Discuss via WhatsApp</span>
            </Button>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary-blue" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                {siteConfig.email}
              </a>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary-blue" />
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
