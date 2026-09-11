import React from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ArrowRight, Mail, Phone, MessageSquare, Sparkles } from "lucide-react";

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
    <section className="bg-slate-950 text-white py-20 sm:py-24 relative overflow-hidden border-t border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(37,99,235,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10 text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transparent Milestones & Deliverables</span>
        </div>

        <h2 className="text-h2 text-white mb-4 tracking-tight">{title}</h2>
        <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Button
            href={primaryCtaHref}
            variant="primary"
            size="lg"
            className="gap-2 font-semibold bg-primary-blue hover:bg-blue-600 text-white shadow-glow"
          >
            <span>{primaryCtaText}</span>
            <ArrowRight className="w-5 h-5" />
          </Button>

          <Button
            href={whatsappUrl}
            external
            variant="secondary"
            size="lg"
            className="bg-slate-900 text-white border-slate-700 hover:bg-slate-800 hover:border-slate-600 gap-2 font-medium"
          >
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>WhatsApp Direct</span>
          </Button>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-400" />
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
              {siteConfig.email}
            </a>
          </div>
          <span className="hidden sm:inline text-slate-700">•</span>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-blue-400" />
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
