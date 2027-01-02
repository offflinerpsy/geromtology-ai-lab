"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SPRING_PRESS, useHydratedReducedMotion } from "@/lib/ease";
import { cn } from "@/lib/utils";

export type BeButtonVariant =
  | "primary"
  | "secondary"
  | "hero-primary"
  | "hero-glass"
  | "ghost";

export type BeButtonSize = "md" | "lg";

export interface BeButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: BeButtonVariant;
  size?: BeButtonSize;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

function isExternalHref(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export function BeButton({
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  arrow = false,
  icon,
  className,
  ariaLabel,
  children,
}: BeButtonProps) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const classes = cn(
    "be-btn",
    `be-btn-${variant}`,
    `be-btn-${size}`,
    arrow && "be-btn-has-arrow",
    className,
  );
  const pressProps =
    prefersReducedMotion || disabled
      ? {}
      : {
          whileTap: { scale: 0.97 },
          transition: SPRING_PRESS,
        };

  const inner = (
    <>
      {icon ? (
        <span className="be-btn-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="be-btn-label">{children}</span>
      {arrow ? (
        <span className="be-btn-arrow" aria-hidden="true">
          <ArrowRight size={size === "lg" ? 18 : 16} strokeWidth={1.9} />
        </span>
      ) : null}
    </>
  );

  if (href) {
    const safeRel =
      isExternalHref(href) && target === "_blank"
        ? (rel ?? "noopener noreferrer")
        : rel;
    return (
      <motion.a
        href={href}
        target={target}
        rel={safeRel}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        {...pressProps}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
      {...pressProps}
    >
      {inner}
    </motion.button>
  );
}

export default BeButton;
