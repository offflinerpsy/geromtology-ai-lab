"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING_SNAPPY } from "@/lib/motion-tokens";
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
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn("be-switch-row", className)}
      data-disabled={disabled ? "true" : "false"}
    >
      <button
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
      >
        <motion.span
          layout={!prefersReducedMotion}
          transition={prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY}
          className="be-switch-thumb"
          aria-hidden="true"
        />
      </button>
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
