import React from "react";
import Link from "next/link";
import { ProjectItem } from "@/types/project";
import { projectsData } from "@/content/projects";
import { servicesData } from "@/content/services";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/work/project-card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ArrowLeft, ArrowRight, Mail, Phone, MessageSquare, Sparkles, ExternalLink } from "lucide-react";

interface ProjectNavigationProps {
  currentProject: ProjectItem;
}

export function ProjectNavigation({ currentProject }: ProjectNavigationProps) {
  const currentIndex = projectsData.findIndex((p) => p.slug === currentProject.slug);
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : null;

  const relatedService = servicesData.find((s) => s.slug === currentProject.serviceSlug);
  const relatedProjects = projectsData.filter((p) => p.slug !== currentProject.slug).slice(0, 2);

  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hantalyze, I reviewed your ${currentProject.title} case study and would like to discuss a similar project.`
  )}`;

  return (
    <>
      {/* Contextual Flow: Related Service Link & Prev/Next Bar */}
      <div className="bg-slate-50 border-t border-b border-slate-200/80 py-6">
        <Container className="max-w-4xl space-y-4">
          {relatedService && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 text-xs font-mono">
              <span className="text-slate-500">Related Engineering Capability:</span>
              <Link
                href={`/services/${relatedService.slug}`}
                className="inline-flex items-center gap-1.5 text-primary-blue hover:text-blue-700 font-semibold transition-colors"
              >
                <span>Learn about our {relatedService.title} Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 text-sm">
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
          </div>
        </Container>
      </div>

      {/* Related Projects Section */}
      {relatedProjects.length > 0 && (
        <Section variant="white" id="related-projects">
          <Container>
            <SectionHeading
              label="More Case Studies"
              title="Explore Other Verified Solutions"
              description="Review technical architectures built across mobile, web, and custom business software."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Case Study Specific Contextual CTA */}
      <section className="bg-slate-950 text-white py-20 sm:py-24 relative overflow-hidden border-t border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(37,99,235,0.25),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tailored Architecture For Your Stack</span>
          </div>

          <h2 className="text-h2 text-white mb-4 tracking-tight">
            Have a similar system challenge to solve?
          </h2>
          <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tell us about your current workflow bottlenecks and technical requirements. We will analyze your scope and propose an engineering implementation plan.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Button
              href={`/contact?service=${currentProject.serviceSlug}`}
              variant="primary"
              size="lg"
              className="gap-2 font-semibold bg-primary-blue hover:bg-blue-600 text-white shadow-glow"
            >
              <span>Inquire About This Solution</span>
              <ArrowRight className="w-5 h-5" />
            </Button>

            <Button
              href={whatsappUrl}
              external
              variant="secondary"
              size="lg"
              className="bg-slate-900 text-white border-slate-700 hover:bg-slate-800 hover:border-slate-600 gap-2 font-medium"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>Discuss via WhatsApp</span>
            </Button>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                {siteConfig.email}
              </a>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-400" />
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
