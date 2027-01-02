"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { SPRING_PRESS, useHydratedReducedMotion } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface BeSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function BeSwitch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  className,
  id,
}: BeSwitchProps) {
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const switchId = id ?? `be-switch-${generatedId}`;
  const labelId = `${switchId}-label`;
  const descriptionId = description ? `${switchId}-desc` : undefined;
  const prefersReducedMotion = useHydratedReducedMotion();

  return (
    <div
      className={cn("be-switch-row", className)}
      data-disabled={disabled ? "true" : "false"}
    >
      <motion.button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        disabled={disabled}
        data-checked={checked ? "true" : "false"}
        className="be-switch"
        onClick={() => onCheckedChange(!checked)}
        whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.96 }}
        transition={prefersReducedMotion ? { duration: 0 } : SPRING_PRESS}
      >
        <motion.span
          layout={!prefersReducedMotion}
          transition={prefersReducedMotion ? { duration: 0 } : SPRING_PRESS}
          className="be-switch-thumb"
          aria-hidden="true"
        />
      </motion.button>
      <div className="be-switch-copy">
        <label htmlFor={switchId} id={labelId} className="be-switch-label">
          {label}
        </label>
        {description ? (
          <p id={descriptionId} className="be-switch-description">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default BeSwitch;
