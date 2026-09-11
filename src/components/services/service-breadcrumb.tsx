import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Container } from "@/components/ui/container";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface ServiceBreadcrumbProps {
  items: BreadcrumbItem[];
}

export function ServiceBreadcrumb({ items }: ServiceBreadcrumbProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `https://hantalyze.com${item.href}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-secondary-bg/80 border-b border-border py-3">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-text">
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-primary-text transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <React.Fragment key={item.href}>
                  <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
                  {isLast ? (
                    <span className="font-semibold text-primary-text" aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className="hover:text-primary-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </Container>
      </div>
    </>
  );
}
