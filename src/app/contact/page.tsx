import type { Metadata } from "next";
import { Facebook, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Start a Software Project | Contact Hantalyze",
  path: "/contact",
  description:
    "Start a project with Hantalyze. Tell us what you want to build, improve, or automate and our team will help shape the next step.",
});

export default function ContactPage() {
  const pageSchema = getBreadcrumbSchema([{ name: "Contact", path: "/contact" }]);

  return (
    <section className="contact-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      />
      <div className="contact-ambient" />
      <div className="site-wrap contact-layout">
        <Reveal className="contact-intro">
          <div className="section-index light">Start a Project</div>
          <h1>Tell us what<br/>you want to<br/><em>make real.</em></h1>
          <p>You do not need a perfect specification. Give us the problem, the context, and what a good outcome would look like. We can shape the next step from there.</p>
          <div className="direct-contact">
            <a href={`mailto:${siteConfig.email}`}><Mail /> <span><small>Email</small>{siteConfig.email}</span></a>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> <span><small>WhatsApp</small>{siteConfig.phone}</span></a>
          </div>
          <div className="contact-connect">
            <span className="connect-label">Connect</span>
            <div className="contact-socials">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                aria-label="Hantalyze on Facebook"
              >
                <Facebook aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                aria-label="Hantalyze on Instagram"
              >
                <Instagram aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                aria-label="Hantalyze on LinkedIn"
              >
                <Linkedin aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                aria-label="Hantalyze on X"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                aria-label="Hantalyze on GitHub"
              >
                <Github aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal className="contact-glass" delay={0.1} direction="left"><ContactForm /></Reveal>
      </div>
    </section>
  );
}
