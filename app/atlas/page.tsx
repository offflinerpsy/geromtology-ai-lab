import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import LongevityBodyAtlas from '@/components/atlas/LongevityBodyAtlas';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';

const path = '/atlas';
const title = '3D Human Longevity Atlas — Interactive Organ & Biomarker Explorer';
const description =
  'Explore 6 key human aging systems in an interactive 3D atlas. Rotate, explode, and jump directly to free US-units bloodwork calculators and peer-reviewed evidence guides.';

export const metadata: Metadata = pageMetadata(title, description, path);

export default function AtlasPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ProAge Atlas 3D Longevity Explorer',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    url: `${SITE_ORIGIN}${path}`,
    description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <main id="main" className="inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="page-hero" style={{ paddingBottom: '28px' }}>
        <div className="container">
          <p className="eyebrow">Interactive 3D Explorer · Educational Only</p>
          <h1>
            3D Human <em>Longevity Atlas.</em>
          </h1>
          <p className="page-lead" style={{ maxWidth: '680px' }}>
            Rotate the body, toggle exploded view, and select any major system to jump directly to free browser-only US bloodwork calculators, 50+ strength guides, and PubMed-indexed evidence summaries.
          </p>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: '72px' }}>
        <LongevityBodyAtlas />
        <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <Link className="text-link" href="/tools">Browse all calculators &amp; check-ins</Link>
          <Link className="text-link" href="/healthy-aging">Read Healthy Aging guides</Link>
        </div>
      </section>
    </main>
  );
}
