"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck, Sparkles } from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/ease";
import Link from "@/components/site/research-link";

type Variant = "evidence" | "measurement" | "study";

const descriptions: Record<Variant, string> = {
  evidence:
    "Interactive Evidence Copilot workflow preview: select a question to see how PubMed-indexed abstracts are scoped, checked, and linked to studies.",
  measurement:
    "Chronological age and nine blood biomarkers feed the published clinical PhenoAge model. This diagram explains the inputs, not a personal result.",
  study:
    "Two overlapping distributions illustrate how an expected difference relates to variation in a two-group study. These are schematic distributions, not observed data.",
};

const labels: Record<Variant, string[]> = {
  evidence: ["Scope check", "Europe PMC abstracts", "Source-linked brief"],
  measurement: ["Age + 9 biomarkers", "Published model", "Clinical PhenoAge"],
  study: ["Expected difference", "Variation", "Study assumptions"],
};

interface CopilotDemoQuery {
  id: string;
  label: string;
  href: string;
  scopeNote: string;
  sources: { pmid: string; note: string }[];
  brief: string;
}

const DEMO_QUERIES: CopilotDemoQuery[] = [
  {
    id: "apob",
    label: "Does ApoB beat LDL-C?",
    href: "/laboratory/ask?q=Does+ApoB+beat+LDL-C",
    scopeNote: "US lipidology · Human cohorts & RCT meta-analyses",
    sources: [
      { pmid: "PMID 26791067", note: "CARDIA 25-yr cohort (n=2,794)" },
      { pmid: "PMID 22453571", note: "JAMA meta-analysis (n=62,154)" },
    ],
    brief:
      "ApoB counts every atherogenic particle (LDL, VLDL, Lp(a)). Cohort data show stronger tracking of coronary calcium when LDL-C and particle count diverge.",
  },
  {
    id: "creatine",
    label: "Creatine after 60 & eGFR?",
    href: "/laboratory/ask?q=Creatine+after+60+and+eGFR",
    scopeNote: "Older-adult RCTs · Renal marker context",
    sources: [
      { pmid: "PMID 29138605", note: "Older-adult training meta-analysis" },
      { pmid: "PMID 24814383", note: "ESPEN protein & muscle consensus" },
    ],
    brief:
      "3–5 g/day paired with resistance training builds lean mass. Because creatine can mildly raise serum creatinine, clinicians may pair cystatin C to interpret eGFR.",
  },
  {
    id: "sunscreen",
    label: "Daily sunscreen & aging?",
    href: "/laboratory/ask?q=Daily+sunscreen+photoaging+RCT",
    scopeNote: "Randomized human trial · Photoaging endpoint",
    sources: [
      { pmid: "PMID 23732711", note: "Nambour 4.5-yr RCT (n=903)" },
    ],
    brief:
      "Adults under 55 applying broad-spectrum SPF daily showed 24% less photoaging over 4.5 years versus discretionary use (odds ratio 0.76, 95% CI 0.59–0.98).",
  },
];

function EvidenceCopilotLive() {
  const prefersReducedMotion = useHydratedReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEMO_QUERIES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  const active = DEMO_QUERIES[activeIndex];

  return (
    <div
      className="copilot-live-stage"
      aria-label={descriptions.evidence}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="copilot-live-tabs" role="tablist" aria-label="Sample Evidence Copilot questions">
        {DEMO_QUERIES.map((q, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={q.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`copilot-live-tab ${isSelected ? "is-active" : ""}`}
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
            >
              <span>{q.label}</span>
              {isSelected && !prefersReducedMotion && !paused ? (
                <motion.span
                  key={`bar-${q.id}`}
                  className="copilot-tab-progress"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.1, ease: "linear" }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={active.id}
          className="copilot-live-pipeline"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <article className="copilot-stage-card">
            <header className="copilot-stage-head">
              <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Scope check</span>
            </header>
            <p className="copilot-stage-query">&ldquo;{active.label}&rdquo;</p>
            <span className="copilot-stage-meta">{active.scopeNote}</span>
          </article>

          <div className="copilot-connector" aria-hidden="true">
            <span className="copilot-connector-line" />
            {!prefersReducedMotion ? (
              <motion.span
                className="copilot-connector-pulse"
                animate={{ x: ["-10%", "110%"], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            ) : null}
          </div>

          <article className="copilot-stage-card">
            <header className="copilot-stage-head">
              <FileSearch size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Europe PMC abstracts</span>
            </header>
            <ul className="copilot-pmid-list">
              {active.sources.map((src) => (
                <li key={src.pmid} className="copilot-pmid-chip">
                  <CheckCircle2 size={13} strokeWidth={2.2} aria-hidden="true" />
                  <div>
                    <strong>{src.pmid}</strong>
                    <small>{src.note}</small>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <div className="copilot-connector" aria-hidden="true">
            <span className="copilot-connector-line" />
            {!prefersReducedMotion ? (
              <motion.span
                className="copilot-connector-pulse"
                animate={{ x: ["-10%", "110%"], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.5, delay: 0.45, repeat: Infinity, ease: "easeInOut" }}
              />
            ) : null}
          </div>

          <article className="copilot-stage-card copilot-stage-brief">
            <header className="copilot-stage-head">
              <Sparkles size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Source-linked brief</span>
            </header>
            <p className="copilot-stage-summary">{active.brief}</p>
            <Link href={active.href} className="copilot-stage-link">
              <span>Ask this in Copilot</span>
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </article>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** A transparent, deterministic process illustration. No invented study values. */
export default function ResearchFlow({ variant = "evidence" }: { variant?: Variant }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (variant === "evidence") return;
    const host = root.current;
    const surface = canvas.current;
    const ctx = surface?.getContext("2d", { alpha: true });
    if (!host || !surface || !ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      ratio = 1,
      frame = 0,
      time = 0,
      last = 0,
      visible = false;
    const ink = "60,81,99";
    const line = (x1: number, y1: number, x2: number, y2: number, alpha = 0.25) => {
      ctx.strokeStyle = `rgba(${ink},${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2);
      ctx.stroke();
    };
    const packet = (x1: number, y1: number, x2: number, y2: number, t: number) => {
      const q = ((t % 1) + 1) % 1,
        m = (x1 + x2) / 2,
        u = 1 - q;
      const x = u * u * u * x1 + 3 * u * u * q * m + 3 * u * q * q * m + q * q * q * x2,
        y = u * u * u * y1 + 3 * u * u * q * y1 + 3 * u * q * q * y2 + q * q * q * y2;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
      glow.addColorStop(0, `rgba(${ink},.65)`);
      glow.addColorStop(1, `rgba(${ink},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(${ink},.95)`;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    };
    const paper = (x: number, y: number, w: number, h: number, alpha = 1, brief = false) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "rgba(0,0,0,.18)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 12;
      const fill = ctx.createLinearGradient(0, 0, w, h);
      fill.addColorStop(0, "#faf9f5");
      fill.addColorStop(1, "#dce1e2");
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 7);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = `rgba(${ink},.45)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = `rgba(${ink},.85)`;
      ctx.fillRect(-w * 0.3, -h * 0.3, w * 0.42, 3);
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = `rgba(${ink},${i === 3 ? 0.2 : 0.35})`;
        ctx.fillRect(-w * 0.3, -h * 0.12 + i * 11, w * (i === 3 ? 0.34 : 0.6), 2);
      }
      if (brief) {
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(${ink},.45)`;
          ctx.beginPath();
          ctx.roundRect(-w * 0.3 + i * w * 0.23, h * 0.25, w * 0.17, 13, 3);
          ctx.stroke();
        }
      }
      ctx.restore();
    };
    const draw = () => {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const w = 900,
        h = 240;
      const scale = Math.min(width / w, height / h);
      ctx.translate((width - w * scale) / 2, (height - h * scale) / 2);
      ctx.scale(scale, scale);
      const t = time / 14;
      if (variant === "study") {
        const baseline = 185,
          center = 450,
          offset = 100 + 25 * Math.sin(t * Math.PI * 2);
        ctx.strokeStyle = `rgba(${ink},.22)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(105, baseline);
        ctx.lineTo(795, baseline);
        ctx.stroke();
        for (let group = 0; group < 2; group++) {
          const mean = center + (group ? offset : -offset);
          const fill = ctx.createLinearGradient(0, 35, 0, baseline);
          fill.addColorStop(0, `rgba(${ink},${group ? 0.23 : 0.12})`);
          fill.addColorStop(1, `rgba(${ink},.015)`);
          ctx.beginPath();
          ctx.moveTo(105, baseline);
          for (let x = 105; x <= 795; x += 3) {
            const y = baseline - 145 * Math.exp(-0.5 * ((x - mean) / 83) ** 2);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(795, baseline);
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
          ctx.beginPath();
          for (let x = 105; x <= 795; x += 3) {
            const y = baseline - 145 * Math.exp(-0.5 * ((x - mean) / 83) ** 2);
            if (x === 105) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `rgba(${ink},${group ? 0.8 : 0.42})`;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.setLineDash([3, 5]);
          ctx.beginPath();
          ctx.moveTo(mean, 40);
          ctx.lineTo(mean, baseline);
          ctx.strokeStyle = `rgba(${ink},.25)`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.strokeStyle = `rgba(${ink},.55)`;
        ctx.beginPath();
        ctx.moveTo(center - offset, 215);
        ctx.lineTo(center + offset, 215);
        ctx.moveTo(center - offset, 209);
        ctx.lineTo(center - offset, 221);
        ctx.moveTo(center + offset, 209);
        ctx.lineTo(center + offset, 221);
        ctx.stroke();
      } else {
        const cy = h / 2,
          left = 165,
          middle = 450,
          right = 735;
        for (let i = 0; i < 5; i++) {
          const y = cy + (i - 2) * 28;
          line(left + 48, y, middle - 70, cy, 0.22);
          packet(left + 48, y, middle - 70, cy, t + i * 0.19);
        }
        line(middle + 70, cy, right - 55, cy, 0.38);
        packet(middle + 70, cy, right - 55, cy, t * 1.5);
        for (let i = 0; i < 10; i++) {
          const x = left - 36 + (i % 2) * 48,
            y = cy - 85 + Math.floor(i / 2) * 40;
          const grad = ctx.createRadialGradient(x - 4, y - 4, 0, x, y, 14);
          grad.addColorStop(0, "#fcfcf9");
          grad.addColorStop(0.55, "#a8b7c2");
          grad.addColorStop(1, "#697d8e");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, 11, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = 2; i >= 0; i--) {
          const x = middle + (i - 1) * 13,
            y = cy + (i - 1) * -11;
          ctx.save();
          ctx.translate(x, y);
          ctx.transform(1, 0.15, -0.3, 1, 0, 0);
          const gradient = ctx.createLinearGradient(-50, -55, 50, 55);
          gradient.addColorStop(0, `rgba(${ink},${i === 0 ? 0.21 : 0.08})`);
          gradient.addColorStop(1, `rgba(${ink},.02)`);
          ctx.fillStyle = gradient;
          ctx.strokeStyle = `rgba(${ink},${i === 0 ? 0.7 : 0.3})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(-49, -56, 98, 112, 8);
          ctx.fill();
          ctx.stroke();
          if (i === 0) {
            for (let row = 0; row < 4; row++) {
              ctx.fillStyle = `rgba(${ink},${0.25 + 0.25 * (0.5 + 0.5 * Math.sin(time * 0.5 - row))})`;
              ctx.fillRect(-28, -31 + row * 19, 55, 3);
            }
          }
          ctx.restore();
        }
        paper(right + 8, cy - 8, 106, 142, 0.28, true);
        paper(right, cy, 106, 142, 1, true);
      }
      host.dataset.phase = time.toFixed(2);
    };
    const tick = (now: number) => {
      time += last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      draw();
      if (visible && !document.hidden && !media.matches) frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      host.dataset.motion = media.matches ? "reduced" : visible && !document.hidden ? "running" : "paused";
      draw();
      if (visible && !document.hidden && !media.matches) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      ratio = Math.min(devicePixelRatio || 1, 1.5);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      draw();
    });
    resize.observe(surface);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(host);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    host.dataset.ready = "true";
    sync();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [variant]);

  if (variant === "evidence") {
    return <EvidenceCopilotLive />;
  }

  return (
    <figure className={`research-flow research-flow-${variant}`} ref={root} aria-label={descriptions[variant]}>
      <div className="research-flow-art">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="research-flow-fallback" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="research-flow-labels" aria-hidden="true">
        {labels[variant].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </figure>
  );
}
