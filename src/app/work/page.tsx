import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { NavLink } from "@/components/ui/nav-link";
import { projects } from "@/content/projects";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, getWorkItemListSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Projects & Case Studies",
  path: "/work",
  description:
    "Explore selected Hantalyze software projects including mobile commerce, pharmacy POS, retail systems, financial platforms, and custom business software.",
});

const serviceMap: Record<string, { label: string; href: string }> = {
  smartmart: { label: "Mobile App Development Service", href: "/services#mobile-app-development" },
  "pharmacy-pos": { label: "Custom Business Software Service", href: "/services#custom-software" },
  dukanlo: { label: "Custom Business Software Service", href: "/services#custom-software" },
  spendexa: { label: "Full-Stack Web Development Service", href: "/services#web-development" },
  estatesync: { label: "Custom Business Software Service", href: "/services#custom-software" },
  "aps-school-college": { label: "Web Development Service", href: "/services#web-development" },
};

export default function WorkPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([{ name: "Work", path: "/work" }]),
      getWorkItemListSchema(),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      />
      <section className="page-hero page-hero-dark">
        <div className="page-hero-glow" />
        <div className="site-wrap page-hero-grid">
          <div><div className="section-index light">Selected work / Text-led edition</div><h1 className="light">Products built around<br/><em>real constraints.</em></h1></div>
          <p className="light-muted">No stock imagery, no invented client metrics, no decorative case-study theatre — just the problem, the system, and the engineering behind it.</p>
        </div>
      </section>

      <section className="work-catalog">
        {projects.map((project, index) => (
          <article id={project.slug} key={project.slug} className={`work-case ${index % 3 === 1 ? "tone-cream" : index % 3 === 2 ? "tone-blue" : "tone-white"}`}>
            <div className="site-wrap work-case-grid">
              <Reveal className="work-case-rail">
                <span>{project.number}</span><div>{project.category}</div><div>{project.year}</div>
              </Reveal>
              <Reveal className="work-case-main" delay={0.06}>
                <h2>{project.title}</h2>
                <p className="work-case-summary">{project.summary}</p>
                <div className="work-case-columns">
                  <div><div className="mini-label">The problem</div><p>{project.problem}</p></div>
                  <div><div className="mini-label">The response</div><p>{project.solution}</p></div>
                </div>
                <div className="work-case-notes">
                  <div><div className="mini-label">Selected engineering</div><ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
                  <div><div className="mini-label">Stack</div><div className="tag-cloud">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.5rem", marginTop: "1.8rem" }}>
                  {project.liveUrl && (
                    <a className="case-live-link" href={project.liveUrl} target="_blank" rel="noreferrer" style={{ marginTop: 0 }}>
                      View live / release <ExternalLink />
                    </a>
                  )}
                  {serviceMap[project.slug] && (
                    <NavLink href={serviceMap[project.slug].href} className="text-button" style={{ fontSize: "0.85rem" }}>
                      Related: {serviceMap[project.slug].label} <span>↗</span>
                    </NavLink>
                  )}
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="chapter chapter-dark split-cta" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="site-wrap">
          <h2 className="light">Have a project with similar engineering requirements?</h2>
          <NavLink href="/contact" className="primary-button light-button">
            Start a Project <ArrowUpRight />
          </NavLink>
        </div>
      </section>
    </>
  );
}
