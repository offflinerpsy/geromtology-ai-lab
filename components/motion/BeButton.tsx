"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import ResearchLink from "@/components/site/research-link";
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
  const classes = cn(
    "be-btn",
    `be-btn-${variant}`,
    `be-btn-${size}`,
    arrow && "be-btn-has-arrow",
    className,
  );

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
    if (isExternalHref(href)) {
      const safeRel =
        target === "_blank" ? (rel ?? "noopener noreferrer") : rel;
      return (
        <a
          href={href}
          target={target}
          rel={safeRel}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        >
          {inner}
        </a>
      );
    }

    return (
      <ResearchLink
        href={href}
        target={target}
        rel={rel}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {inner}
      </ResearchLink>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
    >
      {inner}
    </button>
  );
}

export default BeButton;
