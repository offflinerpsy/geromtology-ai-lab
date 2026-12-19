"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function ArticleReadingProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="ed-reading-progress"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 60,
        backgroundColor: "var(--brand)",
        transformOrigin: "0% 50%",
        scaleX,
        pointerEvents: "none",
      }}
    />
  );
}
