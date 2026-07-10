import { Variants } from "framer-motion";

/**
 * Helper to check and strip transitions if motion reduction is requested
 */
const getTransition = (reduce: boolean, duration: number, ease: any = [0.25, 0.1, 0.25, 1]) => {
  if (reduce) return { duration: 0 };
  return { duration, ease };
};

// 1. Page Load Orchestration (Hero Section)
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (reduce: boolean) => ({
    opacity: 1,
    transition: {
      staggerChildren: reduce ? 0 : 0.15,
      delayChildren: 0.1
    }
  })
};

export const heroRevealVariants: Variants = {
  hidden: (reduce: boolean) => ({
    opacity: 0,
    y: reduce ? 0 : 12
  }),
  visible: (reduce: boolean) => ({
    opacity: 1,
    y: 0,
    transition: getTransition(reduce, 0.35)
  })
};

export const ambientLayerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (reduce: boolean) => ({
    opacity: reduce ? 0.14 : [0, 0.14],
    transition: {
      duration: reduce ? 0 : 1.2,
      delay: reduce ? 0 : 0.8,
      ease: "linear"
    }
  })
};

// 2. Scroll-Triggered Reveals
export const scrollCardVariants: Variants = {
  hidden: (reduce: boolean) => ({
    opacity: 0,
    y: reduce ? 0 : 10
  }),
  visible: (reduce: boolean) => ({
    opacity: 1,
    y: 0,
    transition: getTransition(reduce, 0.32)
  })
};

export const scrollScaleVariants: Variants = {
  hidden: (reduce: boolean) => ({
    opacity: 0,
    scale: reduce ? 1 : 0.97
  }),
  visible: (reduce: boolean) => ({
    opacity: 1,
    scale: 1,
    transition: getTransition(reduce, 0.28)
  })
};

export const scrollSlideVariants: Variants = {
  hidden: (reduce: boolean) => ({
    opacity: 0,
    x: reduce ? 0 : -8
  }),
  visible: (reduce: boolean) => ({
    opacity: 1,
    x: 0,
    transition: getTransition(reduce, 0.3)
  })
};

export const scrollEyebrowVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (reduce: boolean) => ({
    opacity: 1,
    transition: getTransition(reduce, 0.24)
  })
};

// 3. Micro-interactions
export const navLinkHoverVariants: Variants = {
  rest: { color: "var(--body-dev)" },
  hover: {
    color: "var(--primary-dev)",
    transition: { duration: 0.12, ease: "easeOut" }
  }
};

export const serviceCardHoverVariants: Variants = {
  rest: {
    borderColor: "var(--border-dev)"
  },
  hover: {
    borderColor: "rgba(79, 142, 247, 0.4)",
    transition: { duration: 0.18, ease: "easeOut" }
  }
};

export const ctaPressVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1 },
  pressed: (reduce: boolean) => ({
    scale: reduce ? 1 : 0.97,
    transition: { duration: 0.08, ease: "easeInOut" }
  })
};

export const portfolioCardHoverVariants: Variants = {
  rest: { scale: 1 },
  hover: (reduce: boolean) => ({
    scale: reduce ? 1 : 1.02,
    transition: getTransition(reduce, 0.2)
  })
};

// 4. Dashboard State Animations
export const progressBarVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: (reduce: boolean) => ({
    scaleX: 1,
    transition: {
      duration: reduce ? 0 : 0.6,
      ease: [0.22, 1, 0.36, 1] // easeOutExpo
    }
  })
};

export const milestoneLineVariants: Variants = {
  hidden: { height: 0 },
  visible: (reduce: boolean) => ({
    height: "100%",
    transition: getTransition(reduce, 0.4)
  })
};

export const milestoneMarkerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (reduce: boolean) => ({
    opacity: 1,
    transition: getTransition(reduce, 0.25)
  })
};

export const sonarPulseVariants: Variants = {
  animate: (reduce: boolean) => {
    if (reduce) return {};
    return {
      boxShadow: [
        "0 0 0 0 rgba(79, 142, 247, 0.4)",
        "0 0 0 8px rgba(79, 142, 247, 0)"
      ],
      transition: {
        duration: 1.2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    };
  }
};
