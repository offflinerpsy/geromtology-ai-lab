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
import { MEDICAL_REVIEWERS, personSchema } from '@/config/reviewers';
import { pageMetadata } from '@/lib/seo';

const path = '/medical-review-board';
const title = 'Medical Review Board & Scientific Oversight';
const description =
  'Meet the academic gerontology professors providing medical and scientific review for ProAge Atlas guides, the distinct role of the engineering founder, and our four-part PubMed verification workflow.';

export const metadata: Metadata = pageMetadata(title, description, path);

const structuredData = [
  personSchema('andrei-ilnitski'),
  personSchema('kiryl-prashchayeu'),
];

const reviewers = [
  {
    ...MEDICAL_REVIEWERS['andrei-ilnitski'],
    width: 1229,
    height: 1280,
    extendedBio:
      'His published institutional profile records medical training in Vitebsk, Belarus, followed by gerontology and geriatrics training at the Saint Petersburg Institute of Bioregulation and Gerontology and the United Nations International Institute on Ageing in Malta, plus prior leadership roles in regional gerontological societies including the Belarusian Gerontological Society.',
    reviewScope:
      'Longevity biomarkers, preventive health, routine lab test guides, frailty, and rehabilitation.',
  },
  {
    ...MEDICAL_REVIEWERS['kiryl-prashchayeu'],
    width: 1233,
    height: 1275,
    extendedBio:
      'His published institutional profile records medical training in Vitebsk, Belarus, and further training at the Saint Petersburg Institute of Bioregulation and Gerontology, the United Nations International Institute on Ageing in Malta, and Masaryk University in the Czech Republic. He also founded the Research Medical Center "Gerontology" and the international journal "Gerontology."',
    reviewScope:
      'Care planning, Aging in Place, geriatric syndromes, biomarkers of aging, and educational standards.',
  },
];

const toc = [
  { id: 'reviewers', label: 'Academic reviewers' },
  { id: 'founder-role', label: 'Product & engineering role' },
  { id: 'review-workflow', label: 'Verification & review workflow' },
  { id: 'independence', label: 'Independence & scope' },
];

export default function MedicalReviewBoardPage() {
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
                <BreadcrumbPage>Medical Review Board</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Medical review board and scientific oversight</h1>
            <p className="hub-answer-summary">
              ProAge Atlas consumer health guides and comparison pages are reviewed for scientific accuracy against primary peer-reviewed literature by academic gerontology physicians affiliated with the Open Institute of Age and Aging (OIAA). Their institutional credentials remain distinct from software engineering leadership and from any commercial partner relationship.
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
            <Link className="aside-resource" href="/editorial-policy">
              Editorial policy
              <small>Evidence hierarchy &amp; update rules</small>
            </Link>
            <Link className="aside-resource" href="/medical-disclaimer">
              Medical disclaimer
              <small>Educational scope &amp; safety</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="reviewers" className="article-section">
              <h2>Academic reviewers</h2>
              <p>
                Every US consumer guide on biomarkers, longevity testing, supplements, and care planning names its assigned reviewer and last substantive update date. Institutional roles below reflect publicly documented Open Institute of Age and Aging appointments and do not imply startup employment, equity, or commercial endorsement.
              </p>

              <div className="reviewer-board-grid">
                {reviewers.map((reviewer) => (
                  <article
                    key={reviewer.id}
                    id={reviewer.id}
                    className="reviewer-card"
                  >
                    <div className="reviewer-card-head">
                      <div className="reviewer-portrait">
                        <img
                          src={reviewer.imagePath}
                          alt={`Portrait of ${reviewer.fullName}`}
                          width={reviewer.width}
                          height={reviewer.height}
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3>{reviewer.fullName}</h3>
                        <p className="reviewer-role">
                          {reviewer.role}, {reviewer.affiliation} (OIAA)
                        </p>
                        <p className="reviewer-specialty">{reviewer.specialty}</p>
                      </div>
                    </div>
                    <p>{reviewer.bioSummary}</p>
                    <p>{reviewer.extendedBio}</p>
                    <p>
                      <strong>Review focus:</strong> {reviewer.reviewScope}
                    </p>
                    <div className="reviewer-card-footer">
                      <Link className="text-link" href={reviewer.profilePath}>
                        Full institutional profile
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="founder-role" className="article-section">
              <h2>Distinct role: product &amp; engineering founder</h2>
              <div className="founder-note-card">
                <div className="reviewer-portrait">
                  <img
                    src="/images/alex-yarosh-portrait.webp"
                    alt="Portrait of Alex Yarosh, founder of ProAge Atlas"
                    width={1122}
                    height={1402}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3>Alex Yarosh</h3>
                  <p className="reviewer-role">
                    Founder, ProAge Atlas · Product, engineering &amp; applied AI
                  </p>
                  <p>
                    Alex Yarosh builds the software platform, interactive calculators (including the browser-side PhenoAge implementation), data integrations, and AI retrieval workflows. He is not a physician and does not perform clinical or medical review. Clinical interpretation, study-design evaluation, and geriatric care review remain the responsibility of qualified medical specialists.
                  </p>
                  <p>
                    <Link className="text-link" href="/people/alex-yarosh">
                      View founder profile
                    </Link>
                  </p>
                </div>
              </div>
            </section>

            <section id="review-workflow" className="article-section">
              <h2>Four-part PubMed verification &amp; review workflow</h2>
              <p>
                Before a consumer guide or commercial comparison page is marked reviewed, it moves through a documented verification sequence designed to keep claims tied to actual human data.
              </p>

              <div className="trust-workflow-grid">
                <article className="trust-workflow-card">
                  <h3>Primary source selection</h3>
                  <p>
                    Writers pull primary peer-reviewed papers, systematic reviews, and validated clinical instruments rather than press releases, social clips, or secondary blogs.
                  </p>
                </article>
                <article className="trust-workflow-card">
                  <h3>NCBI PubMed identifier check</h3>
                  <p>
                    Every cited PMID, DOI, journal, author group, sample size, and study duration is checked directly against its NCBI PubMed or Europe PMC record before drafting conclusions.
                  </p>
                </article>
                <article className="trust-workflow-card">
                  <h3>Academic accuracy &amp; scope review</h3>
                  <p>
                    The assigned gerontology reviewer checks whether claims reflect the study population, endpoint type (surrogate lab marker vs. clinical outcome), species, and US lab unit conventions.
                  </p>
                </article>
                <article className="trust-workflow-card">
                  <h3>Dated updates &amp; corrections</h3>
                  <p>
                    Pages display a Last Updated date tied to real substantive revisions. When a trial updates, a US price range shifts materially, or an error is flagged, the text is revised and re-dated.
                  </p>
                </article>
              </div>
            </section>

            <section id="independence" className="article-section">
              <h2>Editorial independence &amp; limits of review</h2>
              <div className="article-limitations-box">
                <ul className="editorial-points">
                  <li>
                    <strong>No commercial influence:</strong> Potential affiliate commissions or creator sponsorships never change a reviewer&rsquo;s assessment, a study limitation summary, or a calculator formula.
                  </li>
                  <li>
                    <strong>Educational scope:</strong> Medical review evaluates scientific accuracy and clarity for a general US adult readership. It does not create a doctor-patient relationship or replace advice from your licensed clinician.
                  </li>
                  <li>
                    <strong>Reporting a correction:</strong> If you spot a citation mismatch, unit error, or outdated price range, send the URL and supporting source through our{' '}
                    <Link className="text-link" href="/contact">
                      contact page
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Trust &amp; policies</p>
          <div>
            <Link href="/editorial-policy">
              <span>Standards</span>
              <strong>Editorial policy</strong>
            </Link>
            <Link href="/affiliate-disclosure">
              <span>Commercial integrity</span>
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
