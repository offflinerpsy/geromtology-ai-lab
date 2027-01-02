"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { SPRING_TABS, useHydratedReducedMotion } from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface BeTabItem {
  value: string;
  label: string;
  badge?: string;
  icon?: ReactNode;
}

export interface BeTabsProps {
  items: BeTabItem[];
  value: string;
  onValueChange: (value: string) => void;
  ariaLabel: string;
  variant?: "pill" | "segment";
  className?: string;
}

export function BeTabs({
  items,
  value,
  onValueChange,
  ariaLabel,
  variant = "segment",
  className,
}: BeTabsProps) {
  const rawId = useId();
  const layoutId = `be-tab-pill-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const prefersReducedMotion = useHydratedReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = items.findIndex((item) => item.value === value);

  const moveFocus = (nextIndex: number) => {
    const wrapped = (nextIndex + items.length) % items.length;
    const nextItem = items[wrapped];
    if (!nextItem) return;
    onValueChange(nextItem.value);
    const button = tabRefs.current[wrapped];
    if (button) {
      button.focus();
      button.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (items.length === 0) return;
    const current = activeIndex >= 0 ? activeIndex : 0;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        moveFocus(current + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        moveFocus(current - 1);
        break;
      case "Home":
        event.preventDefault();
        moveFocus(0);
        break;
      case "End":
        event.preventDefault();
        moveFocus(items.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className={cn("be-tabs-wrap", className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        data-variant={variant}
        className="be-tabs"
        onKeyDown={handleKeyDown}
      >
        {items.map((item, index) => {
          const isActive = item.value === value;
          return (
            <button
              key={item.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              data-active={isActive ? "true" : "false"}
              className="be-tab-trigger"
              onClick={() => onValueChange(item.value)}
            >
              {isActive && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : layoutId}
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_TABS}
                  className="be-tab-pill"
                  aria-hidden="true"
                />
              )}
              <span className="be-tab-label">
                {item.icon ? (
                  <span className="be-tab-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                ) : null}
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="be-tab-badge">{item.badge}</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BeTabs;
