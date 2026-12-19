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

const path = '/affiliate-disclosure';
const title = 'Affiliate & Sponsorship Disclosure (US FTC)';
const description =
  'How ProAge Atlas is funded, how affiliate commissions and creator sponsorships work for US readers, why links use rel=sponsored, and how editorial independence is protected.';

export const metadata: Metadata = pageMetadata(title, description, path);

const toc = [
  { id: 'how-we-earn', label: 'How ProAge Atlas is funded' },
  { id: 'link-labeling', label: 'How commercial links are labeled' },
  { id: 'editorial-independence', label: 'What partners cannot influence' },
  { id: 'pricing-notes', label: 'US pricing accuracy' },
];

export default function AffiliateDisclosurePage() {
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
                <BreadcrumbPage>Affiliate Disclosure</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="hub-hero-single">
            <h1>Affiliate and sponsorship disclosure</h1>
            <p className="hub-answer-summary">
              ProAge Atlas is reader-supported. When a commercial partnership is active, we may earn an affiliate commission, referral fee, or direct creator sponsorship from qualifying US lab testing, supplement, or care-planning partners at no additional cost to you. Commercial relationships never alter our clinical summaries, study limitations, or calculator formulas.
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
              <small>Verification &amp; independence</small>
            </Link>
            <Link className="aside-resource" href="/tests">
              Compare lab tests
              <small>US consumer guide</small>
            </Link>
          </aside>

          <div className="article-copy">
            <section id="how-we-earn" className="article-section">
              <h2>How ProAge Atlas is funded</h2>
              <p>
                In accordance with the US Federal Trade Commission (FTC) Endorsement Guides (16 CFR Part 255), we disclose material financial connections wherever a page discusses commercial health, testing, or senior care options.
              </p>
              <p>
                ProAge Atlas keeps core calculators, private self-check-ins, and consumer research guides free to read. To support hosting, engineering, and editorial maintenance, the platform may participate in three types of clearly labeled commercial arrangements:
              </p>
              <ul className="editorial-points">
                <li>
                  <strong>Affiliate links:</strong> If you click a labeled partner link and purchase a lab test, membership, supplement, or home-safety service, we may earn a commission from the vendor at no extra cost to you.
                </li>
                <li>
                  <strong>Direct creator sponsorships:</strong> Selected US health or testing brands may sponsor clearly identified educational slots or offer an approved reader promo code after written contract review.
                </li>
                <li>
                  <strong>Senior-care referral services:</strong> In our Care Planning silo, advisory networks that help families compare Independent Living or Life Plan Communities (CCRC) are typically free to families and funded by referral fees from participating communities.
                </li>
              </ul>
              <p>
                Mentioning a company inside a comparison table does not automatically mean an active affiliate agreement exists. Until a commercial agreement and approved destination URL are finalized, ProAge Atlas keeps those partner slots in neutral comparison mode with no referral tracking link or promo code.
              </p>
            </section>

            <section id="link-labeling" className="article-section">
              <h2>How commercial links are labeled</h2>
              <div className="article-question-cards">
                <article>
                  <h3>Visible page disclosures</h3>
                  <p>
                    Any consumer guide or comparison hub that may link to commercial partners displays a clear disclosure banner near the top of the page — before any partner comparison card or CTA appears.
                  </p>
                </article>
                <article>
                  <h3>Technical HTML attributes</h3>
                  <p>
                    Every active commercial outbound link on Gerontology.app includes <code>rel=&quot;sponsored noopener noreferrer&quot;</code> and opens in a new tab so both readers and search engines can identify paid or commissionable links unambiguously.
                  </p>
                </article>
              </div>
            </section>

            <section id="editorial-independence" className="article-section">
              <h2>What partners cannot influence</h2>
              <div className="article-limitations-box">
                <ul className="editorial-points">
                  <li>
                    <strong>Calculator math stays fixed:</strong> The browser-side Clinical PhenoAge Calculator uses the published Levine et al. (2018) coefficients (PMID 29676998). No sponsor can modify formula weights, reference ranges, or interpretation notes.
                  </li>
                  <li>
                    <strong>Routine options remain side by side:</strong> We compare low-cost standard orders through a primary care clinician, Quest Diagnostics, or Labcorp directly alongside subscription-based longevity panels and DNA methylation kits.
                  </li>
                  <li>
                    <strong>Academic integrity:</strong> Institutional biographies and titles for Open Institute of Age and Aging professors describe their academic roles and review scope — never paid product endorsements.
                  </li>
                </ul>
              </div>
            </section>

            <section id="pricing-notes" className="article-section">
              <h2>US pricing and availability</h2>
              <p>
                Dollar figures listed across our comparison pages reflect approximate US consumer list prices observed when a guide was reviewed. Lab memberships, insurance coverage for routine preventive bloodwork, state-level ordering restrictions, and home-care hourly rates change frequently. Always confirm exact pricing, cancellation rules, and included biomarkers on the provider&rsquo;s official website before purchasing.
              </p>
              <p>
                Questions about this disclosure or a sponsorship relationship? Reach out via our{' '}
                <Link className="text-link" href="/contact">
                  contact page
                </Link>
                .
              </p>
              <p className="funnel-lead-privacy">Last updated December 19, 2026.</p>
            </section>
          </div>
        </div>
      </div>

      <section className="related-pages">
        <div className="container">
          <p className="eyebrow">Related policies</p>
          <div>
            <Link href="/editorial-policy">
              <span>Standards</span>
              <strong>Editorial policy</strong>
            </Link>
            <Link href="/medical-review-board">
              <span>Oversight</span>
              <strong>Medical review board</strong>
            </Link>
            <Link href="/privacy">
              <span>Data handling</span>
              <strong>Privacy &amp; data</strong>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
