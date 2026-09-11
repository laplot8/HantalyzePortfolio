import React from "react";
import { constructMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Globe, FolderKanban, Mail } from "lucide-react";

export const metadata = constructMetadata({
  title: "Page Not Found (404)",
  noIndex: true,
});

export default function NotFound() {
  return (
    <Section variant="white" spacing="large" className="min-h-[70vh] flex items-center">
      <Container className="text-center max-w-xl mx-auto space-y-6">
        <Badge variant="blue" className="font-mono">
          404 Error • Resource Missing
        </Badge>

        <h1 className="text-h1">That page isn&apos;t here.</h1>

        <p className="text-body-lg text-secondary-text leading-relaxed">
          The requested page could not be located. It may have moved, or the web address may be mistyped.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <Button href="/" variant="primary" className="gap-2">
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Button>

          <Button href="/services" variant="secondary" className="gap-2">
            <Globe className="w-4 h-4" />
            <span>Explore Services</span>
          </Button>

          <Button href="/work" variant="secondary" className="gap-2">
            <FolderKanban className="w-4 h-4" />
            <span>View Work</span>
          </Button>

          <Button href="/contact" variant="ghost" className="gap-2">
            <Mail className="w-4 h-4" />
            <span>Contact Us</span>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
