import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { NavLink } from "@/components/ui/nav-link";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "About Hantalyze | Software Product Studio in Pakistan",
  path: "/about",
  description:
    "Learn about Hantalyze, a founder-led software and digital solutions company based in Gujranwala, Pakistan, serving clients locally and internationally.",
});

const principles = [
  ["01", "Solve the actual problem", "We start with the workflow, constraint, user, and business need before deciding what technology belongs in the solution."],
  ["02", "Keep the system understandable", "Clear architecture and explicit decisions matter more than clever complexity that becomes difficult to maintain."],
  ["03", "Show working software early", "Progress is easier to judge when everyone can interact with the real product, not only presentations and status reports."],
  ["04", "Treat polish as part of quality", "Visual hierarchy, motion, responsiveness, error states, accessibility, and performance all shape whether software feels trustworthy."],
];

export default function AboutPage() {
  const pageSchema = getBreadcrumbSchema([{ name: "About", path: "/about" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      />
      <section className="page-hero page-hero-light about-hero">
        <div className="site-wrap page-hero-grid">
          <div><div className="section-index">About / Hantalyze</div><h1>Founder-led.<br/><em>Product obsessed.</em></h1></div>
          <p>Hantalyze is a software and digital solutions company founded in Gujranwala, Pakistan. We build modern digital products with a small-team mindset: direct communication, practical engineering, and close attention to how the final experience feels.</p>
        </div>
      </section>

      <section className="chapter chapter-dark about-manifesto">
        <div className="dark-ambient" />
        <div className="site-wrap story-grid">
          <Reveal><div className="section-index light">The studio</div><h2 className="section-display light">Close to the work<br/>by design.</h2></Reveal>
          <Reveal delay={0.08}><div className="story-copy light-copy"><p>We do not want a long chain between the person describing the problem and the people shaping the solution. The founders stay close to planning, design decisions, engineering, review, and delivery.</p><p>That keeps the feedback loop short and makes it easier to challenge unnecessary scope before it becomes expensive code.</p></div></Reveal>
        </div>
      </section>

      <section className="chapter chapter-cream founders-section">
        <div className="site-wrap">
          <Reveal><div className="section-index">Leadership / Founders</div><h2 className="section-display">Two founders.<br/><em>Hands-on leadership.</em></h2></Reveal>
          <div className="founder-grid">
            <Reveal>
              <article className="founder-card">
                <div className="founder-photo-wrap">
                  <Image
                    src="/assets/images/founders/hantalyze-co-founder-umar-azam.png"
                    alt="Umar Azam, Co Founder of Hantalyze"
                    width={400}
                    height={400}
                    className="founder-photo"
                    priority
                  />
                </div>
                <div>
                  <span>Co-Founder</span>
                  <h3>Umar Azam</h3>
                  <div className="founder-socials">
                    <a
                      href="https://github.com/umarazamdev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="Umar Azam on GitHub"
                    >
                      <Github size={18} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/umarazamdev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="Umar Azam on LinkedIn"
                    >
                      <Linkedin size={18} aria-hidden="true" />
                    </a>
                  </div>
                  <p>As Co Founder of Hantalyze, Umar Azam leads product development, software engineering, mobile and full stack development, technical architecture, and product execution at Hantalyze.</p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="founder-card">
                <div className="founder-photo-wrap">
                  <Image
                    src="/assets/images/founders/hantalyze-co-founder-abdul-hanan.png"
                    alt="Abdul Hanan, Co Founder of Hantalyze"
                    width={400}
                    height={400}
                    className="founder-photo"
                    priority
                  />
                </div>
                <div>
                  <span>Co-Founder</span>
                  <h3>Abdul Hanan</h3>
                  <div className="founder-socials">
                    <a
                      href="https://github.com/abdul-hanandev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="Abdul Hanan on GitHub"
                    >
                      <Github size={18} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/abdul-hanandev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="founder-social-link"
                      aria-label="Abdul Hanan on LinkedIn"
                    >
                      <Linkedin size={18} aria-hidden="true" />
                    </a>
                  </div>
                  <p>As Co Founder of Hantalyze, Abdul Hanan focuses on software engineering, technical collaboration, product execution, delivery operations, and building scalable digital solutions at Hantalyze.</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="chapter chapter-light principles-section">
        <div className="site-wrap section-heading-row"><Reveal><div className="section-index">How we think</div><h2 className="section-display">Principles over<br/><em>performance theatre.</em></h2></Reveal></div>
        <div className="site-wrap principle-list">{principles.map(([n,t,d], i) => <Reveal key={n} delay={i*.04}><div className="principle-row"><span>{n}</span><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </section>

      <section className="chapter chapter-blue about-location"><div className="site-wrap story-grid"><Reveal><div className="section-index light">Gujranwala / Remote</div><h2 className="section-display light">Built here.<br/>Available <em style={{ color: "#000" }}>everywhere.</em></h2></Reveal><Reveal delay={.08}><div className="story-copy light-copy"><p style={{ color: "#000" }}>Our home base is Gujranwala, Punjab. Our delivery model is remote-first, which means the quality of collaboration is built around clear written communication, working previews, source control, and regular review.</p><NavLink href="/contact" className="inverse-link">Start a conversation <ArrowUpRight /></NavLink></div></Reveal></div></section>
    </>
  );
}
