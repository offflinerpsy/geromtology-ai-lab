import { breadcrumbListSchema, pageMetadata, softwareApplicationSchema } from '@/lib/seo';
import { DocumentLink as Link } from '@/components/site/research-link';
import AtlasShell, { MethodNotes } from '@/components/atlas/shell';
import PhenoAgeExplorer from '@/components/atlas/phenoage-explorer';

const path = '/tools/phenoage';
const title = 'PhenoAge Explorer — ProAge Atlas';
const description =
  'Explore the published clinical PhenoAge model with explicit laboratory units, transparent methods and a chronological-age comparison.';

export const metadata = pageMetadata(title, description, path);

const structuredData = [
  softwareApplicationSchema({
    name: title,
    description,
    path,
    applicationCategory: 'HealthApplication',
  }),
  breadcrumbListSchema([
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'PhenoAge Explorer', path },
  ]),
];

export default function Page() {
  return (
    <AtlasShell
      compact
      active={path}
      eyebrow="Research instrument · Clinical biomarkers"
      title={
        <>
          PhenoAge <em>Explorer.</em>
        </>
      }
      description="A published model. Your inputs. A transparent view of what a clinical age estimate can—and cannot—tell us."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <aside className="funnel-inline-cta" aria-label="US units consumer guide and calculator">
        <div className="funnel-inline-cta-copy">
          <p className="funnel-inline-cta-title">Looking for the US Conventional Units guide?</p>
          <p className="funnel-inline-cta-desc">
            Open our full consumer PhenoAge Calculator pre-set to US Quest &amp; Labcorp units, with plain-English reference ranges, a DNA methylation comparison table, and FAQs.
          </p>
        </div>
        <Link className="funnel-btn funnel-btn-primary" href="/calculators/phenoage-biological-age-calculator">
          Open US Calculator Guide
        </Link>
      </aside>
      <PhenoAgeExplorer />
      <MethodNotes title="A measurement deserves context.">
        <article>
          <h3>One model, ten inputs</h3>
          <p>
            Chronological age and nine blood biomarkers enter a fixed Gompertz-based model. We use the original precision coefficients reproduced in the authors’ BioAge implementation. No AI fills gaps or changes the formula.
          </p>
          <Link href="/articles/phenoage-biological-age">Read: What PhenoAge can really tell you</Link>
          {' · '}
          <a href="https://www.aging-us.com/article/101414/text" target="_blank" rel="noreferrer">
            Levine et al., Aging · 2018
          </a>
        </article>
        <article>
          <h3>Units are part of the method</h3>
          <p>
            Albumin, creatinine, glucose and CRP are converted explicitly. The natural logarithm uses CRP in mg/dL. A zero or below-detection CRP cannot be entered as a measured value; missing inputs stop the calculation.
          </p>
          <a href="https://github.com/dayoonkwon/BioAge/blob/master/R/phenoage_calc.R" target="_blank" rel="noreferrer">
            Original coefficient reference
          </a>
        </article>
        <article>
          <h3>Age is not aging speed</h3>
          <p>
            This is clinical PhenoAge, not the 513-CpG DNAm PhenoAge clock. The displayed difference is PhenoAge minus chronological age, not a population-adjusted acceleration residual. Adult research use; the 20–100 input range is a data-entry guardrail, not a validated age range.
          </p>
          <p className="atlas-method-caution">Educational research output. It does not diagnose disease or guide treatment.</p>
        </article>
      </MethodNotes>
    </AtlasShell>
  );
}
