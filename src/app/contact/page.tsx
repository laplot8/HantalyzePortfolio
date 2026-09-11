import React, { Suspense } from "react";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { ServiceBreadcrumb } from "@/components/services/service-breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact/contact-form";
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck, Clock, FileCode } from "lucide-react";

export const metadata = constructMetadata({
  title: "Start a Project | Contact Hantalyze",
  description:
    "Get in touch with Hantalyze to discuss your web application, mobile app, custom software, or AI automation project.",
});

export default function ContactPage() {
  const whatsappNumber = siteConfig.phone.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Hantalyze, I would like to discuss a software project inquiry."
  )}`;

  return (
    <div>
      <ServiceBreadcrumb items={[{ label: "Contact", href: "/contact" }]} />

      <Section variant="white" spacing="large" className="pt-10 sm:pt-14 lg:pt-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Contact Details & Reassurance */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <Badge variant="blue" className="gap-1 mb-4">
                  <MessageSquare className="w-3.5 h-3.5" /> Project Inquiry
                </Badge>
                <h1 className="text-h1 mb-4">Tell us what you want to build.</h1>
                <p className="text-body-lg text-secondary-text leading-relaxed">
                  Share your project, workflow, or business challenge. We&apos;ll review the requirement and help identify the most appropriate technical approach.
                </p>
              </div>

              {/* Direct Contact Cards */}
              <div className="space-y-4 pt-2">
                <Card className="bg-slate-50 border-slate-200 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">Direct Email</h4>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-body font-bold text-primary-text hover:text-primary-blue transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="text-xs text-muted-text mt-0.5">Response within 24 hours</p>
                  </div>
                </Card>

                <Card className="bg-slate-50 border-slate-200 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">WhatsApp Direct</h4>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body font-bold text-primary-text hover:text-emerald-600 transition-colors"
                    >
                      {siteConfig.phone}
                    </a>
                    <p className="text-xs text-muted-text mt-0.5">Instant chat for quick inquiries</p>
                  </div>
                </Card>

                <Card className="bg-slate-50 border-slate-200 p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase text-muted-text font-semibold">Operating Model</h4>
                    <p className="text-body font-bold text-primary-text">{siteConfig.location}</p>
                    <p className="text-xs text-muted-text mt-0.5">Pakistan & International Clients</p>
                  </div>
                </Card>
              </div>

              {/* Reassurance Signals */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2.5 text-xs text-secondary-text">
                  <ShieldCheck className="w-4 h-4 text-primary-blue flex-shrink-0" />
                  <span>Transparent scoping with zero pushy sales pressure</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-secondary-text">
                  <FileCode className="w-4 h-4 text-primary-blue flex-shrink-0" />
                  <span>Full source code ownership upon project completion</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-secondary-text">
                  <Clock className="w-4 h-4 text-primary-blue flex-shrink-0" />
                  <span>Direct technical review by engineering co-founders</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Inquiry Form wrapped in Suspense */}
            <div className="lg:col-span-7">
              <Suspense fallback={
                <Card className="p-10 text-center text-muted-text font-mono text-xs">
                  Loading Project Inquiry Form...
                </Card>
              }>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
