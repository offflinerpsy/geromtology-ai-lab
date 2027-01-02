"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT, useHydratedReducedMotion } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface BeScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function BeScrollReveal({
  children,
  delay = 0,
  className,
}: BeScrollRevealProps) {
  const prefersReducedMotion = useHydratedReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("be-scroll-reveal", className)}
      initial={{ opacity: 0.96, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

export default BeScrollReveal;
