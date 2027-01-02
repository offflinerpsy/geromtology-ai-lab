"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
  EASE_OUT,
  SPRING_PANEL,
  SPRING_SWAP,
  useHydratedReducedMotion,
} from "@/lib/ease";
import { cn } from "@/lib/utils";

export interface BeAccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: ReactNode;
  icon?: ReactNode;
}

export interface BeAccordionProps {
  items: BeAccordionItem[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  className?: string;
}

export function BeAccordion({
  items,
  defaultOpenId = null,
  allowMultiple = false,
  className,
}: BeAccordionProps) {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const prefersReducedMotion = useHydratedReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>(() =>
    defaultOpenId ? [defaultOpenId] : [],
  );

  const toggleItem = (id: string) => {
    setOpenIds((current) => {
      const isOpen = current.includes(id);
      if (allowMultiple) {
        return isOpen ? current.filter((item) => item !== id) : [...current, id];
      }
      return isOpen ? [] : [id];
    });
  };

  return (
    <div className={cn("be-accordion", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `be-acc-trigger-${baseId}-${item.id}`;
        const panelId = `be-acc-panel-${baseId}-${item.id}`;

        return (
          <div
            key={item.id}
            className="be-accordion-item"
            data-open={isOpen ? "true" : "false"}
          >
            <h3 className="be-accordion-heading">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="be-accordion-trigger"
                onClick={() => toggleItem(item.id)}
              >
                <span className="be-accordion-title-group">
                  {item.icon ? (
                    <span className="be-accordion-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="be-accordion-text">
                    <span className="be-accordion-title">{item.title}</span>
                    {item.subtitle ? (
                      <span className="be-accordion-subtitle">
                        {item.subtitle}
                      </span>
                    ) : null}
                  </span>
                </span>
                <motion.span
                  className="be-accordion-chevron"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : SPRING_SWAP
                  }
                  aria-hidden="true"
                >
                  <ChevronDown size={20} strokeWidth={1.75} />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="be-accordion-panel"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, height: "auto" }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          height: 0,
                          transition: { duration: 0.2, ease: EASE_OUT },
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12, ease: EASE_OUT }
                      : SPRING_PANEL
                  }
                >
                  <div className="be-accordion-content">{item.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default BeAccordion;
