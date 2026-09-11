import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "blue" | "secondary" | "dark";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  const variantClasses = {
    default: "bg-secondary-bg text-secondary-text border border-border",
    blue: "bg-blue-50 text-primary-blue border border-blue-100 font-medium",
    secondary: "bg-slate-100 text-slate-700 border border-slate-200",
    dark: "bg-slate-800 text-slate-200 border border-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-mono rounded-full transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
