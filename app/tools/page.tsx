import { calculators } from '@/lib/calculators';
import styles from '../calculators/measure.module.css';
import { breadcrumbListSchema, pageMetadata } from '@/lib/seo';
import { DocumentLink as Link } from '@/components/site/research-link';
import Instruments from '@/components/atlas/instruments';
import { RecentGuides } from '@/components/hubs/GuideShelf';

export const dynamic = 'force-dynamic';

export const metadata=pageMetadata('Health check-ins & research tools — ProAge Atlas','Choose an English health questionnaire, explore clinical PhenoAge or calculate the sample size for a study.','/tools');

const structuredData = breadcrumbListSchema([
  { name: 'Home', path: '/' },
  { name: 'Tools', path: '/tools' },
]);

export default function Page() {
  return (
    <main id="main" className="atlas tools-directory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div className="atlas-container">
        <header className="atlas-heading">
          <h1>A useful place<br/><em>to begin.</em></h1>
          <p className="atlas-lead">Check in on everyday wellbeing, explore a measurement or plan a study.</p>
        </header>
        <Link className="checkins-feature" href="/tools/check-ins">
          <div>
            <h2>Health <em>check-ins.</em></h2>
            <p>Short, step-by-step questionnaires covering mood, sleep, strength and everyday health. Your answers stay in this tab.</p>
          </div>
          <span>Choose a check-in</span>
        </Link>
        <Link className="checkins-feature" href="/atlas" style={{ marginTop: '14px' }}>
          <div>
            <h2>3D Longevity <em>Atlas.</em></h2>
            <p>Rotate 6 human aging systems — heart, brain, kidneys, metabolism, muscle 50+ and skin — linked to free US calculators and PubMed guides.</p>
          </div>
          <span>Open 3D Atlas</span>
        </Link>
        <section className={styles.directory}>
          <h2>Everyday measurements</h2>
          {Object.values(calculators).map(({ path, name }) => <Link key={path} href={path}>{name}</Link>)}
        </section>
        <Instruments />
        <p className="workspace-secondary">These tools support reflection and research. Results do not provide a diagnosis.</p>
        <RecentGuides />
      </div>
    </main>
  );
}
