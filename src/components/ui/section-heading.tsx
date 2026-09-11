import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-16 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <span
          className={cn(
            "inline-block text-label mb-3 font-semibold",
            dark ? "text-cyan-accent" : "text-primary-blue"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "text-h2 font-bold tracking-tight",
          dark ? "text-white" : "text-primary-text"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-body-lg",
            dark ? "text-slate-300" : "text-secondary-text"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
