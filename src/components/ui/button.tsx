import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "link" | "white";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-button";

  const variantClasses = {
    primary:
      "bg-primary-blue text-white hover:bg-bright-blue hover:shadow-card hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] active:bg-blue-700 shadow-subtle",
    secondary:
      "bg-white border border-border text-primary-text hover:bg-secondary-bg hover:border-slate-300 hover:shadow-card hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] shadow-subtle",
    ghost:
      "text-primary-text hover:bg-slate-100 hover:text-primary-text hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]",
    link:
      "text-primary-blue hover:underline p-0 h-auto font-medium rounded-none",
    white:
      "bg-white text-deep-navy hover:bg-slate-100 hover:shadow-card hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] font-semibold shadow-subtle",
  };

  const sizeClasses = {
    sm: "px-3.5 py-2 text-sm gap-1.5",
    md: "px-5 py-2.5 text-sm sm:text-base gap-2",
    lg: "px-7 py-3.5 text-base sm:text-lg gap-2.5 font-semibold",
  };

  const combinedClasses = cn(
    baseClasses,
    variantClasses[variant],
    variant !== "link" && sizeClasses[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} prefetch={true} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
