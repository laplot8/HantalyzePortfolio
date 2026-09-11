import React from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MessageSquare } from "lucide-react";

export function FinalCTA() {
  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hantalyze, I would like to discuss a software project."
  )}`;

  return (
    <MotionSection variant="navy" spacing="large" className="relative overflow-hidden">
      {/* Decorative Subtle Ambient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(21,94,239,0.25),rgba(255,255,255,0))]" />

      <Container className="relative z-10 text-center max-w-3xl">
        <h2 className="text-h2 text-white mb-4">
          Have a software idea or a business process that needs a better system?
        </h2>
        <p className="text-body-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Tell us what you&apos;re trying to build or improve. We&apos;ll help you understand the right technical approach and provide a structured implementation scope.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Button href="/contact" variant="white" size="lg" className="gap-2 font-semibold">
            <span>Start a Project</span>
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
            <span>WhatsApp Us</span>
          </Button>
        </div>

        {/* Direct Contact Reference */}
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
    </MotionSection>
  );
}
