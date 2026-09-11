import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "secondary" | "soft-blue" | "navy";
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
  };

  const spacingClasses = {
    none: "py-0",
    compact: "py-12 lg:py-16",
    default: "py-16 sm:py-20 lg:py-24",
    large: "py-20 sm:py-28 lg:py-32",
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
