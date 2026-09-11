import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({
  children,
  className,
  hoverable = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "liquid-glass border border-slate-200/80 rounded-card p-6 sm:p-8 shadow-card transition-all duration-300 relative overflow-hidden",
        hoverable && "hover:shadow-elevated hover:-translate-y-1 hover:border-primary-blue/40",
        className
      )}
      {...props}
    >
      {/* Specular top hairline */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />
      {children}
    </div>
  );
}
