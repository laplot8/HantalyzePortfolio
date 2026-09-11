import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { FeaturedWork } from "@/components/home/featured-work";
import { WhyHantalyze } from "@/components/home/why-hantalyze";
import { ProcessSection } from "@/components/home/process-section";
import { TechnologySection } from "@/components/home/technology-section";
import { AISection } from "@/components/home/ai-section";
import { AboutPreview } from "@/components/home/about-preview";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = constructMetadata();

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <FeaturedWork />
      <WhyHantalyze />
      <ProcessSection />
      <TechnologySection />
      <AISection />
      <AboutPreview />
      <FinalCTA />
    </>
  );
}
