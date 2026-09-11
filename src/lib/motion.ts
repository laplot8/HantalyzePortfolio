import { Variants } from "framer-motion";

export const motionTokens = {
  duration: {
    fast: 0.2,
    normal: 0.3,
    slow: 0.45,
  },
  ease: [0.16, 1, 0.3, 1] as const,
};

// Page entry transition
export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.normal,
      ease: motionTokens.ease,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease,
    },
  },
};

// Generic fade up
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.normal,
      ease: motionTokens.ease,
    },
  },
};

// Stagger parent container
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

// Stagger item child
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.normal,
      ease: motionTokens.ease,
    },
  },
};

// Accordion collapse/expand
export const accordionVariants: Variants = {
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: motionTokens.duration.normal, ease: motionTokens.ease },
      opacity: { duration: motionTokens.duration.fast },
    },
  },
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: motionTokens.duration.normal, ease: motionTokens.ease },
      opacity: { duration: motionTokens.duration.normal, delay: 0.05 },
    },
  },
};
