import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WorkClient } from "@/components/work/work-client";
import { ServiceCTA } from "@/components/services/service-cta";
import { ArrowRight, FolderKanban } from "lucide-react";

export const metadata = constructMetadata({
  title: "Featured Engineering Work & Case Studies",
  description:
    "Explore Hantalyze's engineering case studies and software solutions built for web platforms, cross-platform mobile apps, and custom business software.",
});

export default function WorkPage() {
  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Work", href: "/work" }]} />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="max-w-3xl">
            <Badge variant="blue" className="gap-1 mb-4">
              <FolderKanban className="w-3.5 h-3.5" /> Technical Case Studies
            </Badge>

            <h1 className="text-h1 mb-6">
              Selected work. Real engineering decisions.
            </h1>

            <p className="text-body-lg text-secondary-text mb-8 leading-relaxed">
              Hantalyze&apos;s portfolio showcases software, mobile applications, business systems, AI solutions, and digital products built around real workflows and practical operational requirements.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button href="/contact" variant="primary" size="lg" className="gap-2">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore All Services
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Interactive Work Client Component */}
      <WorkClient />

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to build software tailored to your business?"
        description="Share your project requirements with our engineering team and let's map out a clear implementation scope."
        primaryCtaText="Start Your Project"
      />
    </div>
  );
}
