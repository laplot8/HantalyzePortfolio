import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata = constructMetadata({
  title: "Terms of Use",
  description: "Terms of use governing the Hantalyze website and digital properties.",
});

export default function TermsPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Terms of Use", href: "/terms" }]} />

      <Section variant="white" spacing="large">
        <Container className="max-w-3xl">
          <h1 className="text-h1 mb-4">Terms of Use</h1>
          <p className="text-xs font-mono text-muted-text mb-8">
            Last Updated: September 2026
          </p>

          <div className="space-y-6 text-body text-secondary-text leading-relaxed">
            <p>
              Welcome to the official website of {siteConfig.name} (<a href={siteConfig.url} className="text-primary-blue underline">{siteConfig.url}</a>). By accessing or viewing this website, you agree to comply with the following Terms of Use.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              1. Informational Nature of Website Content
            </h2>
            <p>
              The content on this website is provided for informational and preliminary inquiry purposes only. Descriptions of services, technical processes, solution blueprints, and technology stacks reflect our general engineering practices.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200 text-primary-blue font-semibold">
              2. No Project Agreement Created by Website Use
            </h2>
            <p className="font-medium text-primary-text bg-blue-50 p-4 rounded-xl border border-blue-100">
              Visiting this website, filling out a contact form, or communicating via email or WhatsApp does <strong>not</strong> constitute a formal software development agreement or binding project contract. A formal project engagement begins only after scope, commercial terms, milestone deliverables, and a formal agreement are accepted by both parties.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              3. Intellectual Property Rights
            </h2>
            <p>
              All website designs, branding elements, logo assets, UI component code, text copy, and custom graphics displayed on this website are the intellectual property of {siteConfig.name} and are protected under copyright laws.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              4. Acceptable Website Use
            </h2>
            <p>
              You agree to use this website only for lawful purposes. You must not attempt to compromise website security, submit malicious code or spam via forms, or scrape website content without explicit written consent.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              5. Limitation of Website Liability
            </h2>
            <p>
              {siteConfig.name} provides website content on an &quot;as is&quot; basis without warranties of any kind. While we strive to maintain accurate information, we are not liable for errors, website interruptions, or reliance placed on unverified website content prior to a formal contract.
            </p>

            <h2 className="text-h3 text-xl font-bold text-primary-text pt-4 border-t border-slate-200">
              6. Contact Information
            </h2>
            <p>
              For questions regarding these Terms of Use, please reach out directly to:{" "}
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
