import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, serializeSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use",
  path: "/terms",
  description: "Review the terms and conditions governing the use of the Hantalyze website and software development inquiries.",
});

export default function TermsPage() {
  const pageSchema = getBreadcrumbSchema([{ name: "Terms of Use", path: "/terms" }]);

  return (
    <section className="legal-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(pageSchema) }}
      /><div className="site-wrap legal-wrap"><div className="section-index">Legal / Terms</div><h1>Terms & Conditions</h1><p className="legal-date">Last updated: September 2026</p><div className="legal-copy">
    <p>These terms apply to use of the Hantalyze website. They do not replace a signed project agreement or statement of work.</p>
    <h2>1. Website information</h2><p>Service descriptions, project summaries, technology references, and other website content are provided for general information. Actual project scope, deliverables, timelines, ownership, pricing, and support obligations are defined separately in written agreements.</p>
    <h2>2. No contract from an inquiry</h2><p>Submitting a form, sending an email, or starting a WhatsApp conversation does not by itself create a binding software-development agreement. An engagement begins only when both parties accept the applicable written terms.</p>
    <h2>3. Intellectual property</h2><p>The Hantalyze brand, website design, original website copy, and site assets remain protected by applicable intellectual-property laws. Client-project ownership is governed by the relevant project agreement.</p>
    <h2>4. Acceptable use</h2><p>You may not attempt to compromise the website, submit malicious payloads, automate abusive form submissions, or intentionally interfere with the site or its hosting infrastructure.</p>
    <h2>5. External services</h2><p>The website may link to third-party websites, project deployments, social platforms, or communication services. Hantalyze is not responsible for the content or availability of third-party services.</p>
    <h2>6. Availability and liability</h2><p>We aim to keep this website accurate and available, but it is provided on an “as available” basis. To the extent permitted by law, Hantalyze is not liable for losses caused solely by temporary website interruption or reliance on preliminary website information before a formal agreement.</p>
        <h2>7. Contact</h2><p>Questions about these terms can be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
      </div></div></section>
  );
}
