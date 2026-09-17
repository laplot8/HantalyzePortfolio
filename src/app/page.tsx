import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FluidOrb } from "@/components/sections/fluid-orb";
import { Reveal, TextReveal } from "@/components/motion/reveal";
import { NavLink } from "@/components/ui/nav-link";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { processSteps } from "@/content/process";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Company in Pakistan | Hantalyze",
  description:
    "Hantalyze builds web platforms, mobile apps, custom business software, AI-enabled workflows, and digital solutions for teams in Pakistan and worldwide.",
  path: "/",
});

const featured = projects.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-mesh" />
        <div className="site-wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="status-dot" /> Software & digital solutions · Pakistan / Worldwide</div>
            <h1 className="hero-title" aria-label="We build software that moves business forward">
              <TextReveal>We build software</TextReveal>
              <TextReveal className="hero-title-accent">that moves business</TextReveal>
              <TextReveal>forward.</TextReveal>
            </h1>
            <Reveal delay={0.18}>
              <p className="hero-lead">
                Hantalyze designs and engineers web platforms, mobile products, custom business software, and AI-enabled workflows for teams that want technology to do more than look good.
              </p>
              <div className="hero-actions">
                <NavLink href="/contact" className="primary-button">Start a Project <ArrowUpRight /></NavLink>
                <NavLink href="/work" className="text-button">View Our Work <span>↗</span></NavLink>
              </div>
            </Reveal>
          </div>
          <Reveal className="hero-visual" direction="left" delay={0.1}><FluidOrb /></Reveal>
        </div>
        <div className="site-wrap hero-foot">
          <div>Build · Automate · Analyze · Grow</div>
          <a href="#studio-intro" className="scroll-link">Scroll to explore <ArrowDown /></a>
        </div>
      </section>

      <section id="studio-intro" className="chapter chapter-light intro-chapter">
        <div className="site-wrap editorial-grid">
          <Reveal><div className="section-index">01 / Hantalyze</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="editorial-heading">Ambitious by nature.<br/><em>Meticulous by design.</em></h2>
            <p className="editorial-lead">We combine product thinking, engineering discipline, and a strong visual point of view to turn complex ideas into clear, useful digital products.</p>
          </Reveal>
        </div>
        <div className="site-wrap principle-strip">
          <div><span>01</span><strong>Business before buzzwords.</strong><p>Technology choices follow the problem, not the other way around.</p></div>
          <div><span>02</span><strong>Design and engineering together.</strong><p>Interaction, architecture, and implementation evolve as one system.</p></div>
          <div><span>03</span><strong>Built to keep moving.</strong><p>Clean foundations make future iterations easier instead of more fragile.</p></div>
        </div>
      </section>

      <section className="chapter chapter-dark work-preview">
        <div className="dark-ambient" />
        <div className="site-wrap section-heading-row">
          <Reveal>
            <div className="section-index light">02 / Selected work</div>
            <h2 className="section-display light">Real systems.<br/>Different problems.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="section-aside light-muted">A text-led selection of products across retail, finance, real estate, mobile commerce, and institutional web.</p>
          </Reveal>
        </div>
        <div className="site-wrap project-list">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <NavLink href={`/work#${project.slug}`} className="project-row">
                <span className="project-number">{project.number}</span>
                <div className="project-row-main">
                  <div className="project-meta">{project.category} · {project.year}</div>
                  <h3>{project.shortTitle}</h3>
                  <p>{project.summary}</p>
                </div>
                <div className="project-arrow"><ArrowUpRight /></div>
              </NavLink>
            </Reveal>
          ))}
        </div>
        <div className="site-wrap work-preview-footer"><NavLink href="/work" className="inverse-link">Explore all work <ArrowUpRight /></NavLink></div>
      </section>

      <section className="chapter chapter-cream services-preview">
        <div className="site-wrap section-heading-row">
          <Reveal><div className="section-index">03 / Capabilities</div><h2 className="section-display">From idea to<br/><em>operating system.</em></h2></Reveal>
          <Reveal delay={0.08}><p className="section-aside">Focused services that cover the parts of a digital product that need to work together, not live in separate silos.</p></Reveal>
        </div>
        <div className="site-wrap service-index">
          {services.map((service) => (
            <NavLink href={`/services#${service.slug}`} key={service.slug} className="service-index-row">
              <span>{service.number}</span><h3>{service.title}</h3><p>{service.intro}</p><ArrowUpRight />
            </NavLink>
          ))}
        </div>
      </section>

      <section className="chapter chapter-blue process-preview">
        <div className="site-wrap process-grid">
          <Reveal>
            <div className="section-index light">04 / Approach</div>
            <h2 className="section-display light">Clear thinking.<br/>Tight loops.<br/>Working software.</h2>
            <NavLink href="/services#process" className="inverse-link">How we work <ArrowUpRight /></NavLink>
          </Reveal>
          <div className="process-list">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <div className="process-row"><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter chapter-light story-preview">
        <div className="site-wrap story-grid">
          <Reveal>
            <div className="section-index">05 / Built in Gujranwala</div>
            <h2 className="section-display">Small studio.<br/><em>Serious intent.</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="story-copy">
              <p>Hantalyze is a founder-led software and digital solutions company based in Gujranwala, Pakistan, working remotely with clients wherever the right project takes us.</p>
              <p>We are deliberately hands-on: the people discussing the product are close to the people designing and engineering it.</p>
              <NavLink href="/about" className="text-button">Meet Hantalyze <span>↗</span></NavLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="closing-cta">
        <div className="closing-liquid" />
        <div className="site-wrap closing-grid">
          <div><div className="section-index light">Have something worth building?</div><h2>Let’s make it<br/><em>real.</em></h2></div>
          <NavLink href="/contact" className="cta-orbit" aria-label="Start a project"><span>Start a Project</span><ArrowUpRight /></NavLink>
        </div>
      </section>
    </>
  );
}
