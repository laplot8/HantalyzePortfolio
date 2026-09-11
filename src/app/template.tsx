"use client";

import React from "react";
import { motion } from "framer-motion";
import { pageTransitionVariants } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransitionVariants}
      className="w-full flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
