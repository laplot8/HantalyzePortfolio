import { Variants } from "framer-motion";

export const motionTokens = {
  duration: {
    instant: 0.1,
    fast: 0.2,
    normal: 0.35,
    slow: 0.55,
    deliberate: 0.8,
  },
  ease: [0.22, 1, 0.36, 1] as const, // Quintic ease-out: smooth, elegant, zero bounce
  easeIn: [0.32, 0, 0.67, 0] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  spring: {
    gentle: { type: "spring", stiffness: 220, damping: 24 } as const,
    snappy: { type: "spring", stiffness: 340, damping: 28 } as const,
    subtle: { type: "spring", stiffness: 180, damping: 20 } as const,
  },
};

// Route/Page Transition
export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 8,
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
    y: -6,
    transition: {
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease,
    },
  },
};

// Staged Hero Entrance Choreography
export const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export const heroChildVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.slow,
      ease: motionTokens.ease,
    },
  },
};

export const heroArtVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: motionTokens.duration.deliberate,
      ease: motionTokens.ease,
      delay: 0.2,
    },
  },
};

// Section Header / Title Reveal
export const sectionTitleVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.slow,
      ease: motionTokens.ease,
    },
  },
};

// Stagger Parent Container
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

// Stagger Item Child
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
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

// Card / Mockup Reveal with subtle scale
export const cardRevealVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: motionTokens.duration.slow,
      ease: motionTokens.ease,
    },
  },
};

// Accordion Collapsible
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
      opacity: { duration: motionTokens.duration.normal, delay: 0.04 },
    },
  },
};

// Interactive Hover Helpers
export const hoverScaleSmall = {
  whileHover: { y: -2, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } },
  whileTap: { y: 0, scale: 0.985, transition: { duration: 0.1 } },
};

export const hoverCardElevate = {
  whileHover: {
    y: -4,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};
