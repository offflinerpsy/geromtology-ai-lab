"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Maximize2, X } from "lucide-react";
import { EASE_OUT } from "@/lib/motion-tokens";

export interface ArticleFigureProps {
  src: string;
  alt: string;
  caption: string;
  aspect?: "16:9" | "4:5";
}

export default function ArticleFigure({
  src,
  alt,
  caption,
  aspect = "16:9",
}: ArticleFigureProps) {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const captionId = useId();
  const isPortrait = aspect === "4:5";
  const width = isPortrait ? 1080 : 1280;
  const height = isPortrait ? 1350 : 720;

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const figureClass = isPortrait
    ? "ed-figure ed-figure-portrait"
    : "ed-figure ed-figure-wide";

  const dialog = isClient
    ? createPortal(
          <AnimatePresence>
            {open ? (
              <motion.div
                className="ed-lightbox-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={alt}
                aria-describedby={captionId}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.22,
                  ease: EASE_OUT,
                }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  className={
                    isPortrait
                      ? "ed-lightbox-panel ed-lightbox-panel-portrait"
                      : "ed-lightbox-panel"
                  }
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, scale: 1 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.26,
                    ease: EASE_OUT,
                  }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="ed-lightbox-frame">
                    <button
                      ref={closeButtonRef}
                      type="button"
                      className="ed-lightbox-close"
                      aria-label="Close expanded figure"
                      onClick={() => setOpen(false)}
                    >
                      <X size={18} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                    <img
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      decoding="async"
                      className="ed-lightbox-image"
                    />
                  </div>
                  <p id={captionId} className="ed-lightbox-caption">
                    {caption}
                  </p>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
    : null;

  return (
    <>
      <figure className={figureClass}>
        <button
          ref={triggerRef}
          type="button"
          className="ed-figure-trigger"
          aria-label={`Expand figure: ${caption}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="ed-figure-frame">
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              decoding="async"
              className="ed-figure-image"
            />
            <span className="ed-figure-expand-pill" aria-hidden="true">
              <Maximize2 size={13} strokeWidth={2} />
              <span>Expand</span>
            </span>
          </span>
        </button>
        <figcaption className="ed-figure-caption">{caption}</figcaption>
      </figure>
      {dialog}
    </>
  );
}
