import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description: "Read the Hantalyze privacy policy and website data practices for visitors and project inquiries.",
});

export default function PrivacyPage() {
  const pageSchema = getBreadcrumbSchema([{ name: "Privacy Policy", path: "/privacy" }]);

  return (
    <section className="legal-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      /><div className="site-wrap legal-wrap"><div className="section-index">Legal / Privacy</div><h1>Privacy Policy</h1><p className="legal-date">Last updated: September 2026</p><div className="legal-copy">
    <p>Hantalyze respects the privacy of people who contact us through {siteConfig.url}. This policy explains what information we collect through this website and how it is used.</p>
    <h2>1. Information you provide</h2><p>When you send a project inquiry, you may provide your name, email address, company, service interest, budget range, timeline, and project details. Optional direct contact channels such as email or WhatsApp are governed by the privacy practices of those services.</p>
    <h2>2. How we use it</h2><p>We use inquiry information to understand your request, reply to you, prepare project scoping or proposals, and communicate about a potential or active engagement. We do not sell inquiry information to advertisers or data brokers.</p>
    <h2>3. Contact-form delivery</h2><p>If email delivery is configured, contact-form submissions are sent through the configured email provider. Production credentials are stored only in server-side environment variables and are not exposed to browser code.</p>
    <h2>4. Spam and security controls</h2><p>The website uses input validation, a hidden honeypot field, and request-rate controls to reduce automated abuse. Server and hosting providers may also process standard technical logs such as IP addresses and request metadata for security and operations.</p>
    <h2>5. Analytics and cookies</h2><p>Optional analytics are disabled unless an analytics ID is configured. When analytics are enabled, the site asks for consent before loading the analytics script. Essential browser or hosting functionality may operate without marketing cookies.</p>
    <h2>6. Data retention and deletion</h2><p>Inquiry information is retained only as long as reasonably necessary for business communication, record keeping, security, or legal obligations. You can ask us to correct or delete information you submitted.</p>
        <h2>7. Contact</h2><p>For privacy requests, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
      </div></div></section>
  );
}
