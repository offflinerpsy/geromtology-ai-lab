"use client";

import { useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface BeAnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

function formatNumericValue(
  value: number,
  decimals: number,
  prefix: string,
  suffix: string,
): string {
  const safeValue = Number.isFinite(value) ? value : 0;
  const formatted = safeValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${formatted}${suffix}`;
}

export function BeAnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: BeAnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const spring = useSpring(value, {
    stiffness: 110,
    damping: 22,
    mass: 0.9,
  });
  const display = useTransform(spring, (latest) =>
    formatNumericValue(latest, decimals, prefix, suffix),
  );

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  if (prefersReducedMotion) {
    return (
      <span className={cn("be-animated-number", className)}>
        {formatNumericValue(value, decimals, prefix, suffix)}
      </span>
    );
  }

  return (
    <motion.span className={cn("be-animated-number", className)}>
      {display}
    </motion.span>
  );
}

export default BeAnimatedNumber;
