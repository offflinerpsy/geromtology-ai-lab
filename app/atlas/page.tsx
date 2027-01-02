import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import LongevityBodyAtlas from '@/components/atlas/LongevityBodyAtlas';
import { breadcrumbListSchema, pageMetadata, softwareApplicationSchema } from '@/lib/seo';

const path = '/atlas';
const title = '3D Human Longevity Atlas — Interactive Organ & Biomarker Explorer';
const description =
  'Explore 6 key human aging systems in an interactive 3D atlas. Rotate, explode, and jump directly to free US-units bloodwork calculators and peer-reviewed evidence guides.';

export const metadata: Metadata = pageMetadata(title, description, path);

export default function AtlasPage() {
  const schema = [
    softwareApplicationSchema({
      name: 'ProAge Atlas 3D Longevity Explorer',
      description,
      path,
      applicationCategory: 'HealthApplication',
    }),
    breadcrumbListSchema([
      { name: 'Home', path: '/' },
      { name: '3D Human Longevity Atlas', path },
    ]),
  ];

  return (
    <main id="main" className="inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="page-hero atlas-page-hero">
        <div className="container">
          <h1>
            3D Human <em>Longevity Atlas.</em>
          </h1>
          <p className="page-lead atlas-page-lead">
            Rotate the body, toggle exploded view, and select any major system to jump directly to free browser-only US bloodwork calculators, 50+ strength guides, and PubMed-indexed evidence summaries.
          </p>
        </div>
      </section>
      <section className="container atlas-page-body">
        <LongevityBodyAtlas />
        <div className="atlas-page-links">
          <Link className="text-link" href="/tools">Browse all calculators &amp; check-ins</Link>
          <Link className="text-link" href="/healthy-aging">Read Healthy Aging guides</Link>
        </div>
      </section>
    </main>
  );
}
