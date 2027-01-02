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
import AffiliateDisclosure from '@/components/funnel/AffiliateDisclosure';
import InlineToolCTA from '@/components/funnel/InlineToolCTA';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleTakeawayBox from '@/components/editorial/ArticleTakeawayBox';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import BeButton from '@/components/motion/BeButton';
import { faqPageSchema, medicalWebPageSchema, pageMetadata, SITE_ORIGIN, speakableSchema } from '@/lib/seo';

const path = '/articles/ai-blood-test-interpretation';
const pageTitle = 'AI Blood Test Interpretation: Safe Prompts, Errors & Citations';
const headline = 'AI blood test interpretation: what works, common errors, and how to verify';
const description =
  'Learn how to use AI safely to prepare questions from US lab reports — plus peer-reviewed evidence on citation hallucinations (PMID 37679503, 37337480) and privacy rules.';
const heroUrl = `${SITE_ORIGIN}/images/articles/ai-blood-test-interpretation.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'AI blood test interpretation',
    'interpret lab results with AI safely',
    'ChatGPT blood test errors',
    'US lab unit conversion AI',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Sunlit research desk with aluminum laptop, brass pen, folded blank sheet, and glasses' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Sunlit research desk with aluminum laptop, brass pen, folded blank sheet, and glasses' }],
  },
};

const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: `${SITE_ORIGIN}${path}`,
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_ORIGIN}${path}` },
  image: [{ '@type': 'ImageObject', url: heroUrl, width: 1200, height: 675 }],
  speakable: speakableSchema(['h1', '.ed-takeaway-body p']),
  author: { '@type': 'Organization', name: 'Gerontology.app', url: `${SITE_ORIGIN}/` },
  publisher: { '@type': 'Organization', name: 'Gerontology.app', url: `${SITE_ORIGIN}/` },
};

const medicalSchema = medicalWebPageSchema({
  title: pageTitle,
  description,
  path,
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  about: 'Consumer use of artificial intelligence for laboratory report interpretation',
});

const faqItems = [
  {
    question: 'Should I upload my full PDF lab report with my name and date of birth to an AI chat?',
    answer:
      'No. Strip personally identifiable information (name, address, DOB, medical record number) before pasting numeric values into any external AI tool. For simple ratios like PhenoAge, TG/HDL, HOMA-IR, or eGFR, use browser-only calculators that never send your numbers off your device.',
  },
  {
    question: 'Why do general AI chatbots make mistakes on blood test citations?',
    answer:
      'Peer-reviewed audits (Walters & Wilder, 2023, PMID 37679503; Bhattacharyya et al., 2023, PMID 37337480) documented high rates of fabricated or inaccurate bibliographic references in ungrounded LLM medical replies. Always click through to a live PubMed or guideline source rather than trusting an unlinked journal name.',
  },
  {
    question: 'What is the biggest numerical error AI makes on US vs. European lab values?',
    answer:
      'Unit confusion. Mixing mg/L with mg/dL on hs-CRP (a 10× error), mg/dL with mmol/L on lipids or glucose, or mg/dL with µmol/L on creatinine can flip a result into the opposite risk category.',
  },
  {
    question: 'How does the ProAge Atlas Evidence Copilot stay grounded?',
    answer:
      'Our public Evidence Copilot retrieves up to six real PubMed-indexed abstracts via Europe PMC (or curated evidence notes), validates citation identifiers before displaying the answer, and refuses personal diagnostic or treatment advice.',
  },
];

const toc = [
  { id: 'what-ai-does-well', label: 'Where AI helps safely' },
  { id: 'common-failure-modes', label: '3 failure modes on lab panels' },
  { id: 'four-step-checklist', label: 'Safe 4-step workflow' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function AiBloodTestGuidePage() {
  return (
    <main id="main" className="inner-page article-editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faqItems)).replace(/</g, '\\u003c') }} />
      <ArticleReadingProgress />

      <section className="page-hero article-hero-compact">
        <div className="container">
          <Breadcrumb className="page-breadcrumbs">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/healthy-aging">Healthy Aging</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>AI Blood Test Interpretation</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">AI &amp; Lab Literacy · Updated January 2, 2027</p>
              <h1><em>AI blood test</em> interpretation: what works, common errors, and how to verify</h1>
              <p className="page-lead">
                General AI chatbots explain terminology fluently — yet unit swaps, missing clinical context, and fabricated citations remain documented risks. Use this grounded workflow to turn raw lab numbers into sharper doctor questions.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/laboratory/ask" variant="primary" size="md" arrow>
                  Try Grounded Evidence Copilot
                </BeButton>
                <BeButton href="/tools" variant="secondary" size="md">
                  Browse Local Calculators
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/ai-blood-test-interpretation.jpg"
                alt="Sunlit research desk with closed brushed aluminum laptop, brass pen, blank folded sheet, and eyeglasses"
                width={1200}
                height={675}
                style={{ width: '100%', height: 'auto', borderRadius: '6px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <aside className="article-sidebar">
          <ArticleToc items={toc} />
        </aside>
        <article className="article-body">
          <AffiliateDisclosure />
          <ArticleTakeawayBox label="Answer-First Summary">
            <p>
              AI tools are most useful for translating lab terminology and drafting focused questions before a medical visit — never for diagnosing disease or changing prescriptions. Published audits document fabricated medical citations in ungrounded LLMs (PMID 37679503; PMID 37337480), so compute ratios locally in deterministic calculators and verify every clinical claim against live PubMed or guideline sources.
            </p>
          </ArticleTakeawayBox>

          <h2 id="what-ai-does-well">Where AI helps vs. where deterministic math wins</h2>
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="AI vs deterministic lab math comparison table">
              <table>
                <thead>
                  <tr><th>Task</th><th>Best tool</th><th>Why</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Ratios &amp; equations</strong> (PhenoAge, eGFR, HOMA-IR, TG/HDL)</td><td>Browser-only calculators</td><td>Exact formulas, zero hallucination, numbers stay on device</td></tr>
                  <tr><td><strong>Glossary &amp; visit prep questions</strong></td><td>AI assistant (no PII)</td><td>Turns abbreviations like RDW-CV or uACR into plain English</td></tr>
                  <tr><td><strong>Checking research claims</strong></td><td>PubMed-grounded Evidence Copilot</td><td>Validates live abstracts instead of guessing journal citations</td></tr>
                  <tr><td><strong>Diagnosis &amp; treatment decisions</strong></td><td>Your licensed clinician</td><td>Accounts for exam, medications, symptoms, and prior labs</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <h2 id="common-failure-modes">Three documented failure modes on lab panels</h2>
          <ul>
            <li><strong>1. Unit-system swaps:</strong> Reading 1.5 mg/L of hs-CRP as 1.5 mg/dL inflates risk 10×; mixing mg/dL and mmol/L flips lipid ratios completely.</li>
            <li><strong>2. Fabricated or mismatched references:</strong> Both Walters &amp; Wilder (PMID 37679503) and Bhattacharyya et al. (PMID 37337480) found that fluent AI prose routinely attaches plausible-sounding but nonexistent or wrong journal citations when ungrounded.</li>
            <li><strong>3. Missing pre-analytical context:</strong> A chatbot cannot tell you whether your draw was fasting, taken two days after a viral cold, or skewed by creatine supplements affecting serum creatinine.</li>
          </ul>

          <InlineToolCTA
            silo="tests"
            title="Run your numbers privately before asking AI"
            description="Compute eGFR, HOMA-IR, Non-HDL, TG/HDL, Zone 2, and PhenoAge locally in your browser — zero uploads."
            ctaLabel="Open Free Calculator Suite"
            href="/tools"
          />

          <h2 id="four-step-checklist">Safe 4-step workflow for every blood panel</h2>
          <p>
            First, run exact numbers inside deterministic calculators (<Link href="/calculators/egfr-kidney-calculator">CKD-EPI 2021 eGFR</Link>, <Link href="/calculators/homa-ir-calculator">HOMA-IR</Link>, <Link href="/calculators/non-hdl-cholesterol-calculator">Non-HDL</Link>). Second, remove all personal identifiers before querying an AI tool. Third, verify every claim using live PubMed abstracts or clinical reporting guidance (TRIPOD+AI, PMID 38626948). Fourth, bring 2–3 written questions to your clinician.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/37679503/" target="_blank" rel="noopener noreferrer">Walters &amp; Wilder (2023), Sci Rep — Fabrication and errors in bibliographic citations generated by ChatGPT (PMID 37679503)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/37337480/" target="_blank" rel="noopener noreferrer">Bhattacharyya et al. (2023), Cureus — High Rates of Fabricated References in ChatGPT-Generated Medical Content (PMID 37337480)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/38626948/" target="_blank" rel="noopener noreferrer">Collins et al. (2024), BMJ — TRIPOD+AI reporting guidance for clinical prediction models (PMID 38626948)</a></li>
          </ul>

          <ArticleFunnelStack silo="tests" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
