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
import { MEDICAL_REVIEWERS } from '@/config/reviewers';
import { medicalWebPageSchema, pageMetadata } from '@/lib/seo';

const path = '/editorial-policy';
const title = 'Editorial Policy & Evidence Standards';
const description =
  'How ProAge Atlas researches, writes, verifies PubMed citations, labels human versus animal evidence, separates commercial partnerships from editorial reviews, and handles corrections.';

export const metadata: Metadata = pageMetadata(title, description, path);

const structuredData = medicalWebPageSchema({
  title,
  description,
  path,
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  reviewerId: 'andrei-ilnitski',
});

const toc = [
  { id: 'evidence-hierarchy', label: 'Evidence hierarchy' },
  { id: 'pubmed-verification', label: 'PubMed citation checks' },
  { id: 'commercial-separation', label: 'Editorial vs. commercial separation' },
  { id: 'writing-standards', label: 'Plain-English writing rules' },
  { id: 'corrections', label: 'Corrections & updates' },
];

export default function EditorialPolicyPage() {
  return (
    <main id="main" className="inner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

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
                <BreadcrumbPage>Editorial Policy</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Editorial policy and evidence standards</h1>
            <p className="hub-answer-summary">
              ProAge Atlas publishes US consumer guides on biological age, routine lab testing, healthy aging, and care planning using verifiable peer-reviewed literature. We rank human randomized trials and meta-analyses ahead of observational cohorts, explicitly label mouse or cell studies, verify every PubMed identifier, and separate commercial partnerships from editorial judgment.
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
            <Link className="aside-resource" href="/medical-review-board">
              Medical review board
              <small>OIAA academic reviewers</small>
            </Link>
            <Link className="aside-resource" href="/affiliate-disclosure">
              Affiliate disclosure
              <small>FTC commercial policy</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="evidence-hierarchy" className="article-section">
              <h2>Evidence hierarchy we follow</h2>
              <p>
                Health and longevity headlines routinely treat a mouse study, a small open-label pilot, and a large human randomized trial as if they carried equal weight. Our guides place study designs into clear tiers so readers can see what has actually been shown in people.
              </p>

              <div className="article-table-wrap">
                <div
                  className="article-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label="Evidence hierarchy table"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Evidence tier</th>
                        <th scope="col">Examples</th>
                        <th scope="col">How we report it</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Strongest human evidence</th>
                        <td>Systematic reviews, meta-analyses, and well-powered human randomized controlled trials (RCTs)</td>
                        <td>Lead with clinical outcomes, absolute effect sizes, participant age, duration, and notable side effects.</td>
                      </tr>
                      <tr>
                        <th scope="row">Human observational evidence</th>
                        <td>Large cohort studies (such as NHANES), longitudinal aging registries, and cross-sectional brain imaging</td>
                        <td>State clearly that association does not prove causation and note possible confounding factors.</td>
                      </tr>
                      <tr>
                        <th scope="row">Small or surrogate human trials</th>
                        <td>Short-duration safety pilots, blood-marker shifts (e.g., NAD+ levels or methylation scores) without clinical endpoints</td>
                        <td>Separate biomarker movement from proven changes in lifespan, strength, cognition, or disease risk.</td>
                      </tr>
                      <tr>
                        <th scope="row">Preclinical research</th>
                        <td>Mouse models, non-human species, and cell-culture experiments</td>
                        <td>Label the species directly in the headline or opening paragraph; never extrapolate doses or benefits to humans.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section id="pubmed-verification" className="article-section">
              <h2>NCBI PubMed verification for cited studies</h2>
              <p>
                Every scientific claim tied to a published paper links to a verifiable record — typically an NCBI PubMed identifier (PMID), PubMed Central open-access record (PMCID), or digital object identifier (DOI). Before publication, our editorial process checks:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Record existence and match:</strong> The PMID resolves to the exact study authors, journal, year, and title described in the text.
                </li>
                <li>
                  <strong>Key study numbers:</strong> Sample size, age range, follow-up duration, intervention dose, and control group details match the published abstract or full text.
                </li>
                <li>
                  <strong>US lab unit accuracy:</strong> Biomarker guides default to US conventional units (such as <code>mg/dL</code> for glucose and creatinine, <code>g/dL</code> for albumin, and <code>mg/L</code> for hs-CRP) and flag conversions where formulas expect different scaling.
                </li>
                <li>
                  <strong>Zero fabricated credentials:</strong> We never invent clinical statistics, patient counts, ORCID profiles, Google Scholar links, or study outcomes.
                </li>
              </ul>
            </section>

            <section id="commercial-separation" className="article-section">
              <h2>Strict separation of commercial partnerships and editorial reviews</h2>
              <p>
                ProAge Atlas is reader-supported and may earn referral fees or creator sponsorships from qualifying US lab testing, supplement, or care-planning services. Those business relationships operate behind a clear editorial wall:
              </p>
              <div className="article-question-cards">
                <article>
                  <h3>Partners cannot buy favorable conclusions</h3>
                  <p>
                    No vendor approves article copy, hides study limitations, or alters the published Levine et al. (2018) PhenoAge equation. Lower-cost routine lab orders at Quest or Labcorp are compared directly alongside paid memberships.
                  </p>
                </article>
                <article>
                  <h3>Transparent labeling &amp; pending neutrality</h3>
                  <p>
                    Monetized pages carry an FTC-compliant disclosure near the top and mark active commercial links with <code>rel=&quot;sponsored noopener noreferrer&quot;</code>. Unconfirmed partners are never disguised with fake promo codes or dead buttons.
                  </p>
                </article>
              </div>
              <p>
                Read full details on our{' '}
                <Link className="text-link" href="/affiliate-disclosure">
                  Affiliate Disclosure page
                </Link>
                .
              </p>
            </section>

            <section id="writing-standards" className="article-section">
              <h2>Anti-hype writing standards</h2>
              <p>
                Our voice follows calm, plain-English American consumer health journalism. We avoid exaggerated anti-aging promises, filler introductions, vague buzzwords, and alarmist headlines.
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Answer first:</strong> Guides open with a concise 40–60 word summary stating the direct takeaway, key nuance, and main limitation.
                </li>
                <li>
                  <strong>Respectful silo separation:</strong> Consumer longevity and lab-testing content stays strictly separated from family care-planning guides covering Aging in Place, Independent Living, and Life Plan Communities (CCRC).
                </li>
                <li>
                  <strong>Clear AI disclosures:</strong> Our public Evidence Copilot searches up to six PubMed-indexed abstracts via Europe PMC at answer time. It does not retrieve full paywalled papers, perform systematic reviews, or substitute for human medical review.
                </li>
              </ul>
            </section>

            <section id="corrections" className="article-section">
              <h2>Correction &amp; update policy</h2>
              <div className="article-limitations-box">
                <p>
                  Health research and US consumer lab pricing change frequently. Every substantive consumer guide displays a <strong>Last Updated</strong> date reviewed alongside{' '}
                  <Link className="text-link" href="/medical-review-board">
                    {MEDICAL_REVIEWERS['andrei-ilnitski'].fullName}
                  </Link>{' '}
                  or{' '}
                  <Link className="text-link" href="/medical-review-board#kiryl-prashchayeu">
                    {MEDICAL_REVIEWERS['kiryl-prashchayeu'].fullName}
                  </Link>
                  .
                </p>
                <ul className="editorial-points">
                  <li>
                    <strong>Material errors:</strong> Verified factual, citation, or unit-conversion errors are corrected promptly once confirmed against primary sources.
                  </li>
                  <li>
                    <strong>Price and availability shifts:</strong> Commercial test and senior-care cost ranges represent approximate US list prices and carry reminders to verify current vendor pricing directly.
                  </li>
                  <li>
                    <strong>How to report an issue:</strong> Submit the page URL, the sentence in question, and a primary source reference via the{' '}
                    <Link className="text-link" href="/contact">
                      contact form
                    </Link>
                    . Do not include personal medical records.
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
          <p className="eyebrow">Related policies</p>
          <div>
            <Link href="/medical-review-board">
              <span>Oversight</span>
              <strong>Medical review board</strong>
            </Link>
            <Link href="/affiliate-disclosure">
              <span>Funding</span>
              <strong>Affiliate disclosure</strong>
            </Link>
            <Link href="/medical-disclaimer">
              <span>Safety</span>
              <strong>Medical disclaimer</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
