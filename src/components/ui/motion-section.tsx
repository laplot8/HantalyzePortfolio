"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUpVariants } from "@/lib/motion";

interface MotionSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
  variant?: "white" | "secondary" | "soft-blue" | "navy";
  spacing?: "default" | "compact" | "large" | "none";
  id?: string;
}

export function MotionSection({
  children,
  className,
  variant = "white",
  spacing = "default",
  id,
  ...props
}: MotionSectionProps) {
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
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUpVariants}
      className={cn(variantClasses[variant], spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}
