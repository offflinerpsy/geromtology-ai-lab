"use client";

import { useEffect, useRef } from "react";
import { Activity, ArrowUpRight, FlaskConical, Home } from "lucide-react";
import { BeButton } from "@/components/motion/BeButton";
import type { CellularHeroController } from "@/lib/cellular-hero";
import { DocumentLink as Link } from "./research-link";

const quickDecisions = [
  {
    href: "/calculators/phenoage-biological-age-calculator",
    question: "Have blood results?",
    action: "Run the 9-marker PhenoAge Calculator",
    Icon: Activity,
  },
  {
    href: "/tests",
    question: "Need to order labs?",
    action: "Compare Quest, Labcorp & longevity tests",
    Icon: FlaskConical,
  },
  {
    href: "/check-ins/aging-in-place",
    question: "Planning for a parent?",
    action: "Take the 2-min Aging in Place check-in",
    Icon: Home,
  },
];

export default function HomeHeroAnimated() {
  const artRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<CellularHeroController | null>(null);

  useEffect(() => {
    const root = artRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!root || !image || !canvas) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let loading = false;
    const initialize = async () => {
      if (disposed || loading || controllerRef.current || media.matches) return;
      loading = true;
      try {
        const [{ mountCellularHero }] = await Promise.all([
          import("@/lib/cellular-hero"),
          image.decode(),
        ]);
        if (disposed || media.matches) return;
        controllerRef.current = mountCellularHero(root, image, canvas, () => {});
      } catch {
        if (!disposed) {
          root.dataset.animationState = "static";
          root.dataset.ready = "false";
        }
      } finally {
        loading = false;
      }
    };
    media.addEventListener("change", initialize);
    void initialize();
    return () => {
      disposed = true;
      media.removeEventListener("change", initialize);
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, []);

  return (
    <section
      className="hero hero-animated hero-beui"
      id="top"
      aria-labelledby="hero-title"
    >
      <div className="hero-art hero-art-live" ref={artRef} aria-hidden="true">
        <img
          ref={imageRef}
          src="/images/cellular-hero.webp"
          alt=""
          fetchPriority="high"
          width="1672"
          height="941"
        />
        <canvas
          ref={canvasRef}
          className="hero-cellular-canvas"
          aria-hidden="true"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-beui-inner container">
        <div className="hero-content hero-beui-copy">
          <p className="hero-eyebrow-pill">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            ProAge Atlas · Medically Reviewed Longevity Tools
          </p>
          <h1 id="hero-title">
            Measure how you are aging.
            <br />
            Plan how you <span>want to live.</span>
          </h1>
          <p className="hero-beui-subtitle">
            Turn routine US bloodwork into your biological age, compare lab
            tests honestly, and plan independent living—without hype.
          </p>
          <div className="hero-beui-actions">
            <BeButton
              href="/calculators/phenoage-biological-age-calculator"
              variant="hero-primary"
              size="lg"
              arrow
            >
              Calculate Your Bio Age (Free)
            </BeButton>
            <BeButton href="/tests" variant="hero-glass" size="lg">
              Compare US Lab Tests
            </BeButton>
          </div>
        </div>

        <nav
          className="hero-decision-strip"
          aria-label="Quick start choices"
        >
          {quickDecisions.map(({ href, question, action, Icon }) => (
            <Link key={href} href={href} className="hero-decision-tile">
              <span className="hero-decision-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={1.85} />
              </span>
              <span className="hero-decision-text">
                <strong>{question}</strong>
                <span>{action}</span>
              </span>
              <span className="hero-decision-arrow" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
