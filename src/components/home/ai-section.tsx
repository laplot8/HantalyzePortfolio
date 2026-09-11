import React from "react";
import { Container } from "@/components/ui/container";
import { MotionSection } from "@/components/ui/motion-section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, ArrowRight, Database, Cpu, CheckCircle2, Workflow } from "lucide-react";

export function AISection() {
  return (
    <MotionSection variant="white">
      <Container>
        <div className="liquid-glass border border-blue-200/70 rounded-card p-8 sm:p-12 shadow-card relative overflow-hidden">
          {/* Specular Highlight Line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Content */}
            <div className="lg:col-span-6 space-y-6">
              <Badge variant="blue" className="gap-1">
                <Bot className="w-3.5 h-3.5" /> Practical Intelligence
              </Badge>
              <h2 className="text-h2">
                Add useful AI where it actually improves the workflow.
              </h2>
              <p className="text-body-lg text-secondary-text leading-relaxed">
                Hantalyze integrates artificial intelligence to automate repetitive operational tasks, index company knowledge bases, and build context-aware assistants without compromising privacy.
              </p>

              <div className="pt-2">
                <Button href="/services/ai-automation" variant="primary" size="lg" className="gap-2">
                  <span>Explore AI & Automation Services</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Right Column: Workflow Visualization Diagram */}
            <div className="lg:col-span-6">
              <Card className="bg-white border-blue-100 p-6 space-y-4 shadow-subtle">
                <div className="flex items-center justify-between text-xs font-mono text-muted-text border-b border-border pb-3">
                  <span>Practical AI Integration Flow</span>
                  <span className="text-primary-blue font-semibold">Privacy Secure</span>
                </div>

                {/* Workflow Nodes */}
                <div className="space-y-3">
                  {/* Step 1: Input */}
                  <div className="flex items-center gap-3 p-3 bg-secondary-bg rounded-lg border border-slate-200">
                    <div className="w-8 h-8 rounded bg-blue-100 text-primary-blue flex items-center justify-center flex-shrink-0 font-bold">
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-primary-text">1. Company Data & APIs</h4>
                      <p className="text-[11px] text-muted-text">Documents, CRM records, support logs</p>
                    </div>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-primary-blue">
                    <Workflow className="w-4 h-4" />
                  </div>

                  {/* Step 2: Processing */}
                  <div className="flex items-center gap-3 p-3 bg-blue-50/70 rounded-lg border border-blue-100">
                    <div className="w-8 h-8 rounded bg-primary-blue text-white flex items-center justify-center flex-shrink-0 font-bold">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-primary-text">2. Custom LLM / AI Layer</h4>
                      <p className="text-[11px] text-muted-text">Context-aware retrieval & intent parsing</p>
                    </div>
                  </div>

                  {/* Flow Arrow */}
                  <div className="flex justify-center text-primary-blue">
                    <Workflow className="w-4 h-4" />
                  </div>

                  {/* Step 3: Output */}
                  <div className="flex items-center gap-3 p-3 bg-slate-900 text-white rounded-lg">
                    <div className="w-8 h-8 rounded bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">3. Automated Business Action</h4>
                      <p className="text-[11px] text-slate-300">Instant customer support or task execution</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </MotionSection>
  );
}
