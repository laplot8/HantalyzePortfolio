import React from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MessageSquare, Sparkles } from "lucide-react";

export function FinalCTA() {
  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hantalyze, I would like to discuss a software project."
  )}`;

  return (
    <section className="bg-slate-950 text-white py-20 sm:py-28 relative overflow-hidden border-t border-slate-800">
      {/* Specular Edge Refraction Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />

      {/* Dynamic Radial Mesh Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(37,99,235,0.35),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-fluid-1" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-fluid-2" />

      <Container className="relative z-10 text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-dark border border-blue-500/30 text-cyan-300 text-xs font-mono mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Start With a Clear Scope</span>
        </div>

        <h2 className="text-h2 text-white mb-4 tracking-tight">
          Have a software project or business process that needs engineering?
        </h2>
        <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Tell us what you&apos;re building. We&apos;ll analyze your requirements, propose the right architecture, and provide a milestone-driven roadmap.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="gap-2 font-semibold bg-primary-blue hover:bg-blue-600 text-white shadow-glow"
          >
            <span>Start a Project</span>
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
            <span>Chat on WhatsApp</span>
          </Button>
        </div>

        {/* Direct Contact Reference */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400 font-mono text-xs">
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
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="text-slate-400">
            {siteConfig.address.city}, Pakistan
          </span>
        </div>
      </Container>
    </section>
  );
}
