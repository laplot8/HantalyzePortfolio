import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  variant?: "light" | "dark" | "gradient";
}

export function HantalyzeIcon({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizeMap = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
    xl: "w-14 h-14",
  };

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-1.5 shadow-md shadow-blue-500/20 transition-all duration-300 group-hover:shadow-blue-500/35 group-hover:scale-105",
        sizeMap[size],
        className
      )}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-white"
        aria-hidden="true"
      >
        {/* Left Vertical Column with Angled Facets */}
        <path
          d="M20 18L38 28V72L20 82V18Z"
          fill="currentColor"
          fillOpacity="0.95"
        />
        {/* Right Vertical Column with Angled Facets */}
        <path
          d="M80 18L62 28V72L80 82V18Z"
          fill="currentColor"
          fillOpacity="0.95"
        />
        {/* Central Intersecting Circuit Traces & Nodes */}
        {/* Top Circuit Bridge */}
        <path
          d="M38 44H46L54 36H62"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Top Circuit Terminal Node */}
        <rect x="58" y="32" width="8" height="8" rx="2" fill="currentColor" />

        {/* Bottom Circuit Bridge */}
        <path
          d="M62 56H54L46 64H38"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom Circuit Terminal Node */}
        <rect x="34" y="60" width="8" height="8" rx="2" fill="currentColor" />

        {/* Central Data Bridge */}
        <path
          d="M38 50H62"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  );
}

export function Logo({
  className,
  showText = true,
  textClassName,
  size = "md",
  href = "/",
  variant = "light",
}: LogoProps) {
  const content = (
    <div className={cn("inline-flex items-center gap-3 group select-none", className)}>
      <HantalyzeIcon size={size} />
      {showText && (
        <div className="flex flex-col">
          <span
            className={cn(
              "font-bold tracking-tight leading-none text-xl sm:text-2xl transition-colors duration-200",
              variant === "dark"
                ? "text-white group-hover:text-blue-400"
                : "text-slate-900 group-hover:text-blue-600",
              textClassName
            )}
          >
            HANTALYZE
          </span>
          <span
            className={cn(
              "text-[10px] font-mono tracking-wider uppercase font-medium mt-0.5 transition-colors",
              variant === "dark" ? "text-slate-400" : "text-slate-500"
            )}
          >
            Software Solutions
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} prefetch={true} className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded-xl">
        {content}
      </Link>
    );
  }

  return content;
}
