import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and data governance practices at Hantalyze.",
});

export default function PrivacyPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Privacy Policy", href: "/privacy" }]} />

      <Section variant="white" spacing="large">
        <Container className="max-w-3xl">
          <h1 className="text-h1 mb-4">Privacy Policy</h1>
          <p className="text-xs font-mono text-muted-text mb-8">
            Last Updated: September 2026
          </p>

          <div className="space-y-6 text-body text-secondary-text leading-relaxed">
            <p>
              At {siteConfig.name}, we prioritize transparency, data confidentiality, and privacy. This Privacy Policy outlines how we handle information submitted through our website (<a href={siteConfig.url} className="text-primary-blue underline">{siteConfig.url}</a>).
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              1. Information We Collect
            </h2>
            <p>
              We collect information that you voluntarily provide to us when submitting a project inquiry via our contact form, email, or WhatsApp. This information may include:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm">
              <li>Your full name and work email address</li>
              <li>Company or organization name (optional)</li>
              <li>Phone number or WhatsApp handle (optional)</li>
              <li>Service interests, timeline preferences, and project scope details</li>
            </ul>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              2. How We Use Your Information
            </h2>
            <p>
              Information provided to Hantalyze is used strictly for legitimate business communications, including:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm">
              <li>Evaluating and responding to your specific project inquiry</li>
              <li>Providing technical scoping, proposals, and project communications</li>
              <li>Delivering requested software engineering and digital services</li>
            </ul>
            <p className="font-semibold text-primary-text">
              We do not sell, rent, or trade client or inquiry information to third-party advertisers or data brokers.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              3. Data Security & Storage
            </h2>
            <p>
              We implement industry-standard administrative, technical, and physical security measures to protect submitted inquiry data against unauthorized access, disclosure, or alteration. Access to project inquiry details is restricted strictly to authorized engineering leads.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              4. Cookies & Analytics
            </h2>
            <p>
              Our website may use essential cookies and lightweight performance analytics to monitor website speed, Core Web Vitals, and technical stability. You can control or disable cookies through your browser settings.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              5. Third-Party Services
            </h2>
            <p>
              When you click on external links (such as WhatsApp communications or social media channels), you may be directed to third-party platforms governed by their respective privacy policies.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              6. Your Privacy Rights & Contact
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of any personal contact information submitted to Hantalyze.
            </p>
            <p>
              For privacy inquiries, contact us directly at:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary-blue font-semibold underline">
                {siteConfig.email}
              </a>
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
