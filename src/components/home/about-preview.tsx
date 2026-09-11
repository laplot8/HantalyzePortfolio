import React from "react";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, ShieldCheck, FileCode, Clock } from "lucide-react";

export function AboutPreview() {
  return (
    <MotionSection variant="secondary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-label text-primary-blue font-semibold">Remote-First Culture</span>
            <h2 className="text-h2">Built Lean. Operated Professionally.</h2>
            <p className="text-body text-secondary-text leading-relaxed">
              Hantalyze is a remote-first software and digital solutions company focused on creating technology around real business needs. We combine software engineering, mobile development, AI and automation with direct communication and a practical delivery process.
            </p>
            <p className="text-body text-secondary-text leading-relaxed">
              Operating out of Pakistan and collaborating with international remote clients, we prioritize architectural quality over superficial scale.
            </p>

            <div className="pt-2">
              <Button href="/about" variant="secondary" className="gap-2">
                <span>Learn More About Hantalyze</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right Column: Key Commitments */}
          <div className="lg:col-span-6 space-y-4">
            <Card className="bg-white">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-primary-text text-base">Clear Milestone Commitments</h3>
                  <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                    Structured sprint schedules with live staging previews and regular technical reviews.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-white">
              <div className="flex items-start gap-3.5">
                <FileCode className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-primary-text text-base">Full Source Code Ownership</h3>
                  <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                    Codebase repository handover terms and IP ownership are defined clearly as part of project agreements.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-white">
              <div className="flex items-start gap-3.5">
                <Clock className="w-6 h-6 text-primary-blue flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-primary-text text-base">Direct Engineer Handoff</h3>
                  <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                    No middle layers. Collaborate directly with the engineering lead managing your software build.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </MotionSection>
  );
}
