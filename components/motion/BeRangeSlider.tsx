"use client";

import { useEffect } from "react";
import { Slider } from "radix-ui";
import { motion, useSpring, useTransform } from "motion/react";
import { SPRING_GLIDE, useHydratedReducedMotion } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface BeRangeSliderProps {
  id?: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onValueChange: (value: number) => void;
  className?: string;
}

export function BeRangeSlider({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  disabled = false,
  onValueChange,
  className,
}: BeRangeSliderProps) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const safeValue = Number.isFinite(value) ? value : (min + max) / 2;
  const clamped = Math.min(max, Math.max(min, safeValue));
  const span = max - min || 1;
  const pct = ((clamped - min) / span) * 100;

  const springPct = useSpring(pct, SPRING_GLIDE);
  const rangeWidth = useTransform(springPct, (latest) => `${Math.min(100, Math.max(0, latest))}%`);

  useEffect(() => {
    if (prefersReducedMotion) {
      springPct.jump(pct);
      return;
    }
    springPct.set(pct);
  }, [pct, prefersReducedMotion, springPct]);

  return (
    <Slider.Root
      className={cn("be-slider", className)}
      value={[clamped]}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onValueChange={(values) => {
        const next = values[0];
        if (typeof next === "number" && Number.isFinite(next)) {
          onValueChange(next);
        }
      }}
    >
      <Slider.Track className="be-slider-track">
        {prefersReducedMotion ? (
          <span
            className="be-slider-range"
            style={{ width: `${pct}%` }}
            aria-hidden="true"
          />
        ) : (
          <motion.span
            className="be-slider-range"
            style={{ width: rangeWidth }}
            aria-hidden="true"
          />
        )}
      </Slider.Track>
      <Slider.Thumb
        id={id}
        className="be-slider-thumb"
        aria-label={label}
        aria-valuetext={unit ? `${clamped} ${unit}` : String(clamped)}
      />
    </Slider.Root>
  );
}

export default BeRangeSlider;
