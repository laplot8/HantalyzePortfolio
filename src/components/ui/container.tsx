import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className,
  size = "default",
  ...props
}: ContainerProps) {
  const sizeClasses = {
    default: "max-w-[1320px]",
    narrow: "max-w-4xl",
    wide: "max-w-[1440px]",
  };

  return (
    <div
      className={cn(
        "mx-auto w-full px-[clamp(1.25rem,5vw,4rem)]",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
