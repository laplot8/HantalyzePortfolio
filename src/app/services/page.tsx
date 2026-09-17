import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { NavLink } from "@/components/ui/nav-link";
import { services } from "@/content/services";
import { processSteps } from "@/content/process";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, getServicesSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Services | Web, Mobile & AI",
  path: "/services",
  description:
    "Explore Hantalyze software development services including web platforms, mobile apps, custom business systems, AI automation, and digital growth.",
});

const relatedWorkMap: Record<string, { label: string; href: string }> = {
  "web-development": { label: "APS Web Portal Case Study", href: "/work#aps-school-college" },
  "mobile-app-development": { label: "SmartMart Mobile Marketplace", href: "/work#smartmart" },
  "custom-software": { label: "Pharmacy POS & Retail Systems", href: "/work#pharmacy-pos" },
  "ai-automation": { label: "Spendexa Financial Platform", href: "/work#spendexa" },
  "digital-growth": { label: "Selected Client Systems", href: "/work" },
};

export default function ServicesPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([{ name: "Services", path: "/services" }]),
      getServicesSchema(),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      />
      <section className="page-hero page-hero-cream">
        <div className="site-wrap page-hero-grid">
          <div><div className="section-index">Services / 05 capabilities</div><h1>Different disciplines.<br/><em>One product mindset.</em></h1></div>
          <p>We connect strategy, interface, engineering, data, and growth so your digital product behaves like one system instead of a stack of disconnected deliverables.</p>
        </div>
      </section>

      <section className="chapter chapter-light service-detail-list">
        <div className="site-wrap">
          {services.map((service, index) => (
            <Reveal key={service.slug}>
              <article id={service.slug} className="service-detail">
                <div className="service-detail-head"><span>{service.number}</span><h2>{service.title}</h2><p>{service.intro}</p></div>
                <div className="service-detail-body">
                  <div>
                    <p className="service-description">{service.description}</p>
                    {relatedWorkMap[service.slug] && (
                      <div style={{ marginTop: "1.25rem" }}>
                        <NavLink href={relatedWorkMap[service.slug].href} className="text-button" style={{ fontSize: "0.85rem" }}>
                          {relatedWorkMap[service.slug].label} <span>↗</span>
                        </NavLink>
                      </div>
                    )}
                  </div>
                  <div><div className="mini-label">What we build</div><ul>{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div><div className="mini-label">Typical stack</div><div className="tag-cloud">{service.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
                </div>
                {index < services.length - 1 && <div className="service-rule" />}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="process" className="chapter chapter-dark process-page-section">
        <div className="site-wrap process-grid">
          <Reveal><div className="section-index light">Process / No theatre</div><h2 className="section-display light">Enough process<br/>to create clarity.<br/><em>Not bureaucracy.</em></h2></Reveal>
          <div className="process-list">{processSteps.map((step, index) => <Reveal key={step.number} delay={index * .05}><div className="process-row"><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div></Reveal>)}</div>
        </div>
      </section>

      <section className="chapter chapter-cream split-cta"><div className="site-wrap"><h2>Not sure which service your project fits into?</h2><NavLink href="/contact" className="primary-button">Tell us what you’re trying to solve <ArrowUpRight /></NavLink></div></section>
    </>
  );
}
