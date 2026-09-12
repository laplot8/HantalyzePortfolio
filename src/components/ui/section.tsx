import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "secondary" | "soft-blue" | "navy" | "dark-navy" | "dark-ink";
  spacing?: "default" | "compact" | "large" | "none";
  id?: string;
}

export function Section({
  children,
  className,
  variant = "white",
  spacing = "default",
  id,
  ...props
}: SectionProps) {
  const variantClasses = {
    white: "bg-background text-primary-text",
    secondary: "bg-secondary-bg text-primary-text",
    "soft-blue": "bg-soft-blue text-primary-text",
    navy: "bg-deep-navy text-white",
    "dark-navy": "section-navy",
    "dark-ink": "section-ink",
  };

  const spacingClasses = {
    none: "py-0",
    compact: "py-10 lg:py-14",
    default: "py-14 sm:py-16 lg:py-20",
    large: "py-16 sm:py-20 lg:py-24",
  };

  return (
    <section
      id={id}
      className={cn(variantClasses[variant], spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </section>
  );
}
