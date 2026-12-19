import type { Metadata } from 'next';
import Link from '@/components/site/research-link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { pageMetadata } from '@/lib/seo';

const path = '/medical-disclaimer';
const title = 'Medical & Educational Disclaimer';
const description =
  'Important US consumer notice explaining that ProAge Atlas calculators, private in-browser check-ins, articles, and AI literature summaries are strictly educational and do not diagnose or treat disease.';

export const metadata: Metadata = pageMetadata(title, description, path);

const toc = [
  { id: 'educational-only', label: 'Educational purposes only' },
  { id: 'calculators-and-checkins', label: 'Calculators & private check-ins' },
  { id: 'ai-summaries', label: 'AI literature summaries' },
  { id: 'emergencies', label: 'When to seek immediate care' },
];

export default function MedicalDisclaimerPage() {
  return (
    <main id="main" className="inner-page">
      <section className="page-hero compact-hero">
        <div className="container">
          <Breadcrumb className="page-breadcrumbs">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Medical Disclaimer</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Medical and educational disclaimer</h1>
            <p className="hub-answer-summary">
              All content on ProAge Atlas (Gerontology.app) — including biological age calculators, lab test comparisons, private self-check-ins, articles, and AI literature summaries — is provided strictly for educational and informational purposes. It does not diagnose medical conditions, forecast personal lifespan, prescribe treatments, or replace individualized care from a licensed US healthcare professional.
            </p>
          </div>
        </div>
      </section>

      <div className="container page-main-content">
        <div className="article-layout">
          <aside className="article-nav">
            <nav aria-label="Page contents">
              {toc.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
            <Link className="aside-resource" href="/privacy">
              Privacy &amp; data
              <small>How browser-only tools work</small>
            </Link>
            <Link className="aside-resource" href="/medical-review-board">
              Medical review board
              <small>Review process &amp; scope</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="educational-only" className="article-section">
              <h2>Not medical advice or a doctor-patient relationship</h2>
              <p>
                Reading guides on this site, entering lab values into an interactive tool, or submitting a question to our public research assistant does not create a physician-patient or clinical advisory relationship. Never delay seeking professional medical evaluation, stop taking a prescribed medication, or start a new supplement or exercise regimen based solely on information published here.
              </p>
              <p>
                Statements about dietary supplements, laboratory panels, or emerging longevity studies have not been evaluated by the US Food and Drug Administration (FDA) as treatments to diagnose, cure, or prevent any disease.
              </p>
            </section>

            <section id="calculators-and-checkins" className="article-section">
              <h2>Calculators and private in-browser check-ins</h2>
              <div className="article-question-cards">
                <article>
                  <h3>Biological age calculators (including PhenoAge)</h3>
                  <p>
                    The Clinical PhenoAge Calculator implements the published Levine et al. (2018) equation using historical US NHANES population data. It is a statistical research model calibrated to group mortality risk — not a diagnostic test, cellular countdown, or personal life-expectancy prediction. Temporary illness, dehydration, fasting status, exercise, or unit-conversion errors can shift the output.
                  </p>
                </article>
                <article>
                  <h3>Browser-only check-ins</h3>
                  <p>
                    Self-reflection and screening questionnaires (including GAD-7, PHQ-9, SARC-F, and the Aging-in-Place readiness check-in) run entirely in your browser tab&rsquo;s memory. Answers are never transmitted to our servers, saved in an account, or sent to the AI assistant. Clearing or reloading the page resets your entries.
                  </p>
                </article>
              </div>
              <p>
                Always verify unusual bloodwork flags, new symptoms, balance changes, or elevated screening scores directly with a qualified clinician.
              </p>
            </section>

            <section id="ai-summaries" className="article-section">
              <h2>AI-assisted literature summaries</h2>
              <p>
                The public Evidence Copilot synthesizes up to six retrieved PubMed-indexed abstracts via Europe PMC or selected curated notes. It does not retrieve full paywalled articles, grade clinical guidelines comprehensively, or evaluate individual medical records. Do not enter personal health information, lab PDFs, names, or confidential patient data into the research assistant.
              </p>
            </section>

            <section id="emergencies" className="article-section">
              <h2>When to seek immediate care</h2>
              <div className="article-limitations-box">
                <ul className="editorial-points">
                  <li>
                    <strong>Medical emergencies (US):</strong> If you are experiencing chest pain, shortness of breath, sudden weakness or confusion, severe bleeding, or another urgent symptom, call <strong>911</strong> or go to the nearest emergency department immediately.
                  </li>
                  <li>
                    <strong>Mental health crisis support (US):</strong> If you or someone you know is in distress or having thoughts of self-harm, call or text <strong>988</strong> to reach the Suicide &amp; Crisis Lifeline, available 24/7 across the United States.
                  </li>
                  <li>
                    <strong>Care-planning decisions:</strong> Legal, Medicare, long-term care insurance, and residential contract decisions should be reviewed with licensed US elder-law, financial, or medical professionals.
                  </li>
                </ul>
              </div>
              <p className="funnel-lead-privacy">Last updated December 19, 2026.</p>
            </section>
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Trust &amp; privacy</p>
          <div>
            <Link href="/privacy">
              <span>Browser-only tools</span>
              <strong>Privacy &amp; data</strong>
            </Link>
            <Link href="/editorial-policy">
              <span>Standards</span>
              <strong>Editorial policy</strong>
            </Link>
            <Link href="/medical-review-board">
              <span>Oversight</span>
              <strong>Medical review board</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
