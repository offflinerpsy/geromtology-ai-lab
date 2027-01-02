'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site/research-link';

interface ParallaxStoryBannerProps {
  title: string;
  subtitle: string;
  layers: { tag: string; heading: string; detail: string; accent: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Scroll-driven 2.5D multi-plane visual banner modeled on google-gemini/demolab
 * `nano-banana-parallax` principles: restrained depth, high WCAG contrast,
 * zero layout shift, and full `prefers-reduced-motion` support.
 */
export default function ParallaxStoryBanner({
  title,
  subtitle,
  layers,
  ctaLabel = 'Explore 3D Longevity Atlas',
  ctaHref = '/atlas',
}: ParallaxStoryBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh - rect.top) / (vh + rect.height);
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-label={title}
      style={{
        position: 'relative',
        margin: '36px 0',
        padding: '32px 26px',
        borderRadius: '14px',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 80% 20%, #164452 0%, #07161F 72%)',
        color: '#FAF7F1',
        border: '1px solid rgba(52,210,179,0.28)',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-24px',
          backgroundImage: 'radial-gradient(rgba(52,210,179,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          transform: `translate3d(0, ${(progress - 0.5) * -28}px, 0)`,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#34D2B3', marginBottom: '8px' }}>
          Depth View · Layered Evidence
        </p>
        <h3 style={{ fontFamily: 'var(--font-heading, Manrope), sans-serif', fontSize: '24px', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
          {title}
        </h3>
        <p style={{ fontSize: '15px', lineHeight: 1.5, color: 'rgba(250,247,241,0.86)', marginBottom: '22px', maxWidth: '640px' }}>
          {subtitle}
        </p>
        <div style={{ display: 'grid', gap: '14px', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          {layers.map((layer, idx) => (
            <div
              key={layer.tag}
              style={{
                padding: '18px',
                borderRadius: '10px',
                background: 'rgba(7,22,31,0.78)',
                border: '1px solid rgba(255,255,255,0.14)',
                borderLeft: `4px solid ${layer.accent}`,
                transform: `translate3d(0, ${(progress - 0.5) * (idx - 1) * -14}px, 0)`,
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.12em', color: layer.accent, textTransform: 'uppercase', marginBottom: '6px' }}>
                {layer.tag}
              </div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', marginBottom: '6px' }}>{layer.heading}</div>
              <div style={{ fontSize: '13.5px', lineHeight: 1.45, color: 'rgba(250,247,241,0.84)' }}>{layer.detail}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link
            href={ctaHref}
            style={{
              display: 'inline-block',
              padding: '10px 18px',
              borderRadius: '8px',
              background: '#34D2B3',
              color: '#06131C',
              fontSize: '13.5px',
              fontWeight: 800,
              textDecoration: 'none',
            }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
