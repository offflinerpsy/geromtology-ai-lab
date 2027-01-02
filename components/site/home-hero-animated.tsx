"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, ArrowUpRight, FlaskConical, Home } from "lucide-react";
import { BeButton } from "@/components/motion/BeButton";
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
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const allowed = !media.matches;
      setMotionEnabled(allowed);
      const vid = videoRef.current;
      if (!vid) return;
      if (!allowed) {
        vid.pause();
        setVideoReady(false);
      } else {
        void vid.play().catch(() => {});
      }
    };
    syncMotion();
    media.addEventListener("change", syncMotion);

    const section = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (section && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const vid = videoRef.current;
          if (!vid) return;
          const visible = entries.some((e) => e.isIntersecting);
          if (visible && !media.matches) {
            void vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(section);
    }

    return () => {
      media.removeEventListener("change", syncMotion);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero hero-animated hero-beui"
      id="top"
      aria-labelledby="hero-title"
    >
      <div
        className="hero-art hero-art-live"
        data-ready={motionEnabled && videoReady ? "true" : "false"}
        data-animation-state={motionEnabled && videoReady ? "playing" : "static"}
        aria-hidden="true"
      >
        <img
          src="/images/hero-longevity-poster.webp"
          alt=""
          fetchPriority="high"
          width="1600"
          height="900"
        />
        {motionEnabled ? (
          <video
            ref={videoRef}
            className="hero-cinema-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-longevity-poster.webp"
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            aria-hidden="true"
          >
            <source src="/videos/hero-longevity.webm" type="video/webm" />
            <source src="/videos/hero-longevity.mp4" type="video/mp4" />
          </video>
        ) : null}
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
