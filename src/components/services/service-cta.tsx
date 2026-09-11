import React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ArrowRight, Mail, Phone, MessageSquare } from "lucide-react";

interface ServiceCTAProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
}

export function ServiceCTA({
  title = "Ready to build software tailored to your business?",
  description = "Tell us about your requirements or current workflow challenges. We will evaluate your scope and propose a clear engineering roadmap.",
  primaryCtaText = "Start Your Project",
  primaryCtaHref = "/contact",
}: ServiceCTAProps) {
  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hantalyze, I would like to discuss a project inquiry."
  )}`;

  return (
    <Section variant="navy" spacing="large" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(21,94,239,0.25),rgba(255,255,255,0))]" />
      <Container className="relative z-10 text-center max-w-3xl">
        <h2 className="text-h2 text-white mb-4">{title}</h2>
        <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Button href={primaryCtaHref} variant="white" size="lg" className="gap-2 font-semibold">
            <span>{primaryCtaText}</span>
            <ArrowRight className="w-5 h-5" />
          </Button>

          <Button
            href={whatsappUrl}
            external
            variant="secondary"
            size="lg"
            className="bg-transparent text-white border-slate-700 hover:bg-slate-800 gap-2"
          >
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>WhatsApp Direct</span>
          </Button>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary-blue" />
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
              {siteConfig.email}
            </a>
          </div>
          <span className="hidden sm:inline text-slate-700">•</span>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary-blue" />
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
