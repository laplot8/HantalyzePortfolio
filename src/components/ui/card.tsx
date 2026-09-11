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
        "bg-white border border-border rounded-card p-6 sm:p-8 shadow-card transition-all duration-200",
        hoverable && "hover:shadow-elevated hover:-translate-y-1 hover:border-blue-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
