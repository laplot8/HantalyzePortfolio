import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { ProblemsSection, ProblemItem } from "@/components/services/problems-section";
import { WhatWeBuild, DeliverableItem } from "@/components/services/what-we-build";
import { RelatedWorkSection } from "@/components/services/related-work-section";
import { ServiceFAQ, FAQItem } from "@/components/services/service-faq";
import { ServiceCTA } from "@/components/services/service-cta";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Smartphone, ArrowRight, WifiOff, BellRing, Layers, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata = constructMetadata({
  title: "Mobile App Development Services | Android & iOS Apps",
  description:
    "Hantalyze develops performant cross-platform mobile applications for iOS and Android using React Native, offline-first data sync, and API integrations.",
});

const mobileProblems: ProblemItem[] = [
  {
    problem: "Disconnected Field Workers",
    impact: "Field staff lose Internet access at remote locations, resulting in lost reports and delayed data submission.",
    solution: "We build offline-first mobile apps that store data locally and automatically sync with central servers once connectivity is restored.",
  },
  {
    problem: "Maintaining Separate Android & iOS Teams",
    impact: "Building separate native codebases doubles development costs and creates feature parity delays.",
    solution: "Where appropriate, cross-platform engineering with React Native allows Android and iOS apps to share a unified codebase without sacrificing user experience.",
  },
  {
    problem: "Mobile Workflows Trapped in Mobile Web Browsers",
    impact: "Mobile web forms lack push notifications, background sync, camera integration, and hardware access.",
    solution: "We build dedicated mobile applications leveraging native device APIs, push messaging, and local storage.",
  },
];

const mobileDeliverables: DeliverableItem[] = [
  {
    title: "Customer Mobile Applications",
    description: "Engaging iOS and Android apps for customer ordering, account management, and service bookings.",
  },
  {
    title: "Field Inspection & Operational Tools",
    description: "Resilient mobile apps for site engineers, inspectors, and delivery personnel with offline support.",
  },
  {
    title: "Mobile POS & Retail Solutions",
    description: "Handheld point-of-sale and inventory tracking mobile interfaces connected to backend databases.",
  },
  {
    title: "Internal Management Apps",
    description: "Role-secured mobile dashboards for managers to approve workflows, track KPIs, and receive alerts.",
  },
];

const mobileFaqs: FAQItem[] = [
  {
    question: "Do you build mobile apps for both Android and iOS?",
    answer:
      "Yes. Using React Native and TypeScript, we develop cross-platform mobile applications that target both iOS (Apple App Store) and Android (Google Play Store) simultaneously.",
  },
  {
    question: "Why do you recommend React Native for cross-platform apps?",
    answer:
      "React Native renders genuine native UI components rather than web views. Where appropriate, cross-platform development allows Android and iOS applications to share a large portion of the codebase, significantly lowering maintenance effort while retaining native fluid performance.",
  },
  {
    question: "Can mobile applications work offline?",
    answer:
      "Yes. We engineer offline-first data pipelines utilizing local storage (such as SQLite or Async Storage) to capture records offline and sync with server APIs when internet connection resumes.",
  },
  {
    question: "Do you assist with publishing mobile apps to app stores?",
    answer:
      "Yes. We prepare your mobile application builds, verify compliance with Apple App Store and Google Play Store guidelines, configure developer accounts, and manage the deployment release process.",
  },
];

export default function MobileAppDevelopmentPage() {
  return (
    <div>
      <ServiceBreadcrumb
        items={[
          { label: "Services", href: "/services" },
          { label: "Mobile App Development", href: "/services/mobile-app-development" },
        ]}
      />

      {/* Hero Section */}
      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="blue" className="gap-1">
                <Smartphone className="w-3.5 h-3.5" /> iOS & Android Mobile Engineering
              </Badge>

              <h1 className="text-h1">
                Mobile apps designed around how your business actually works.
              </h1>

              <p className="text-body-lg text-secondary-text leading-relaxed">
                Hantalyze develops cross-platform mobile applications for Android and iOS using modern technologies, scalable backend integrations, and business-focused workflows.
              </p>

              <div className="flex flex-wrap gap-4 items-center pt-2">
                <Button href="/contact" variant="primary" size="lg" className="gap-2">
                  <span>Discuss Your Mobile App</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/work" variant="secondary" size="lg">
                  View Mobile Case Studies
                </Button>
              </div>
            </div>

            {/* Custom Visual: Mobile UI Shell Composition */}
            <div className="lg:col-span-5">
              <Card className="bg-slate-50 border-slate-200 p-6 space-y-4 shadow-elevated">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-primary-blue" />
                    <span className="text-xs font-mono font-bold text-primary-text">React Native Engine</span>
                  </div>
                  <span className="text-[10px] font-mono bg-blue-50 text-primary-blue px-2 py-0.5 rounded border border-blue-100 font-semibold">
                    iOS & Android
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <WifiOff className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Offline Local Sync</span>
                    </div>
                    <span className="font-mono text-muted-text">SQLite</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BellRing className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Push Notifications</span>
                    </div>
                    <span className="font-mono text-muted-text">FCM / APNs</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary-blue" />
                      <span className="font-semibold text-primary-text">Backend Connection</span>
                    </div>
                    <span className="font-mono text-muted-text">REST APIs</span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-center text-muted-text border-t border-slate-200">
                  Shared Codebase Efficiency • Native UI Components
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problems We Solve */}
      <ProblemsSection items={mobileProblems} />

      {/* What We Build */}
      <WhatWeBuild items={mobileDeliverables} />

      {/* Core Capabilities */}
      <Section variant="secondary" id="capabilities">
        <Container>
          <SectionHeading
            label="Mobile Capabilities"
            title="Cross-Platform Engineering Features"
            description="We build mobile software designed for performance, connectivity resilience, and hardware integration."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white space-y-3">
              <ShieldCheck className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Secure Local Data Storage</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Encrypted local cache handling ensuring confidential company data remains protected on mobile devices.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <WifiOff className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Offline-First Architecture</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Seamless local transaction queueing allowing mobile apps to function uninterrupted without internet.
              </p>
            </Card>

            <Card className="bg-white space-y-3">
              <BellRing className="w-6 h-6 text-primary-blue mb-2" />
              <h3 className="text-h3 text-lg font-bold">Device API & Sensor Access</h3>
              <p className="text-body text-sm text-secondary-text leading-relaxed">
                Integration with device camera, GPS geotagging, push notifications, and biometric authentication.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Technologies */}
      <Section variant="white" id="technologies">
        <Container className="text-center">
          <SectionHeading
            label="Mobile Stack"
            title="Mobile Technologies We Work With"
            description="Modern cross-platform frameworks built for reliability."
            align="center"
          />

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-8">
            {["React Native", "TypeScript", "Node.js", "REST APIs", "SQLite / Async Storage", "Apple App Store Deployment", "Google Play Store Deployment"].map((tech) => (
              <Badge key={tech} variant="blue" className="text-sm py-1.5 px-4 font-mono">
                {tech}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      {/* Related Work */}
      <RelatedWorkSection category="Mobile App" />

      {/* FAQ */}
      <ServiceFAQ items={mobileFaqs} />

      {/* Final CTA */}
      <ServiceCTA
        title="Ready to build a mobile app for your business?"
        description="Share your mobile app requirements with our engineering team and get a structured development plan."
        primaryCtaText="Start Mobile Project"
      />
    </div>
  );
}
