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

const path = '/articles/daily-mobility-routine';
const pageTitle = 'Daily Mobility Routine: 12-Minute Evidence-Based Plan';
const headline = 'Daily mobility routine: 6 joint-friendly moves for desk stiffness and balance';
const description =
  'A practical 12-minute daily mobility routine covering hips, thoracic spine, ankles, and shoulders — grounded in stretching and range-of-motion reviews.';
const heroUrl = `${SITE_ORIGIN}/images/articles/daily-mobility-routine.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'daily mobility routine',
    '12 minute mobility workout',
    'desk stiffness stretches',
    'joint range of motion routine',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Rolled sage cork exercise mat beside a wooden dowel and ceramic water carafe on oak flooring' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Rolled sage cork exercise mat beside a wooden dowel and ceramic water carafe on oak flooring' }],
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
  about: 'Daily joint mobility and range-of-motion exercise routine',
});

const faqItems = [
  {
    question: 'How long should a daily mobility routine take to matter?',
    answer:
      'Consistent 10 to 15 minute sessions targeting major hinge points (ankles, hips, thoracic spine, and shoulders) outperform occasional hour-long stretching sessions. Research on stretching shows dynamic movement pairs well before activity, while brief static holds maintain range of motion after work or exercise (PMID 26642915).',
  },
  {
    question: 'Does mobility replace strength training?',
    answer:
      'No. Mobility unlocks usable joint angles, while resistance training builds muscle mass, bone density, and tendon load tolerance. Pairing both — plus weekly Zone 2 aerobic walks — covers healthy aging fundamentals.',
  },
  {
    question: 'Is morning or evening better for joint mobility?',
    answer:
      'Whichever slot you keep daily. Gentle active motions work well in the morning to shake off overnight stiffness, while slow static holds paired with nasal breathing calm muscle tone before bed.',
  },
  {
    question: 'Should mobility exercises ever cause sharp joint pain?',
    answer:
      'Never. Mild tension or warm muscular stretch is normal; sharp, pinching, or radiating pain means stop, shorten the range, and check in with a physical therapist or physician.',
  },
];

const toc = [
  { id: 'what-research-shows', label: 'Dynamic vs. static stretching' },
  { id: 'twelve-minute-plan', label: '12-minute 6-move routine' },
  { id: 'pair-with-cardio', label: 'Pairing mobility with Zone 2 & strength' },
  { id: 'safety-limits', label: 'Pain limits & progression' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function DailyMobilityRoutinePage() {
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
              <BreadcrumbItem><BreadcrumbPage>Daily Mobility Routine</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Exercise &amp; Mobility · Updated January 2, 2027</p>
              <h1>Daily <em>mobility routine</em>: 12 minutes for desk stiffness and balance</h1>
              <p className="page-lead">
                Six controlled, equipment-free movements targeting the ankles, hips, mid-back, and shoulders — built around what sports-medicine reviews show actually improves usable range of motion.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/zone-2-heart-rate" variant="primary" size="md" arrow>
                  Find Your Zone 2 Heart Rate
                </BeButton>
                <BeButton href="/articles/posture-and-back-strength-after-50" variant="secondary" size="md">
                  Back &amp; Posture Strength Guide
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/daily-mobility-routine.jpg"
                alt="Rolled sage cork exercise mat beside a wooden dowel and ceramic water carafe on oak flooring"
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
              A daily 12-minute mobility routine works best when it cycles smoothly through joints that stiffen from sitting: ankles, hip flexors, thoracic spine, and shoulders. Sports-medicine reviews show dynamic mobility and short static holds improve range of motion reliably without draining strength output when placed properly (PMID 26642915). Consistency beats long occasional stretching marathons.
            </p>
          </ArticleTakeawayBox>

          <h2 id="what-research-shows">What clinical reviews show about stretching and mobility</h2>
          <p>
            Comprehensive reviews report that dynamic stretching increases joint range of motion while preserving power and speed before movement, whereas prolonged static holds (over 60 seconds per muscle immediately before heavy lifting) can temporarily reduce peak force (PMID 26642915). Short, relaxed holds after sitting or workouts — and brief foam rolling (PMID 26618062) — support comfortable range without compromising strength.
          </p>
          <p>
            In older adults, a 1-year randomized trial comparing mind-body movement with stretching and tone training showed measurable improvements in balance, strength, and functional flexibility with regular weekly practice (PMID 22579072).
          </p>

          <h2 id="twelve-minute-plan">12-minute 6-movement daily mobility table</h2>
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="12-minute daily mobility routine table">
              <table>
                <thead>
                  <tr>
                    <th>Movement</th>
                    <th>Target joint</th>
                    <th>Duration / Reps</th>
                    <th>Desk-stiffness cue</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Cat–cow spinal waves</strong></td>
                    <td>Thoracic &amp; lumbar spine</td>
                    <td>2 min · slow nasal breaths</td>
                    <td>Move one vertebra at a time; avoid forcing neck extension</td>
                  </tr>
                  <tr>
                    <td><strong>Open-book thoracic rotations</strong></td>
                    <td>Mid-back &amp; chest</td>
                    <td>2 min (1 min/side)</td>
                    <td>Keep knees stacked while eyes follow rotating hand</td>
                  </tr>
                  <tr>
                    <td><strong>Half-kneeling hip flexor rock</strong></td>
                    <td>Anterior hip &amp; pelvis</td>
                    <td>2 min (1 min/side)</td>
                    <td>Tuck tailbone gently before shifting forward 1–2 inches</td>
                  </tr>
                  <tr>
                    <td><strong>90/90 hip switches</strong></td>
                    <td>Internal &amp; external hip rotation</td>
                    <td>2 min · 8 slow switches</td>
                    <td>Keep chest tall; use fingertips behind you if tight</td>
                  </tr>
                  <tr>
                    <td><strong>Wall ankle knee-to-wall rocks</strong></td>
                    <td>Ankle dorsiflexion</td>
                    <td>2 min (1 min/side)</td>
                    <td>Keep heel flat on floor for smoother walking and stairs</td>
                  </tr>
                  <tr>
                    <td><strong>Scapular wall slides</strong></td>
                    <td>Shoulders &amp; upper back</td>
                    <td>2 min · 10 controlled reps</td>
                    <td>Lightly glide wrists upward without shrugging ears</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="longevity"
            title="Pair daily mobility with your aerobic Zone 2 target"
            description="Calculate your personalized conversational cardio heart-rate band using age and resting pulse."
            ctaLabel="Open Zone 2 Calculator"
            href="/calculators/zone-2-heart-rate"
          />

          <h2 id="pair-with-cardio">Pairing mobility with upright strength &amp; walking</h2>
          <p>
            Mobility opens the door; muscle keeps it open. Pair this 12-minute sequence with two or three brief resistance sessions per week (see our <Link href="/articles/posture-and-back-strength-after-50">back and posture strength guide</Link>) and brisk daily walking so tendons and stabilizer muscles adapt through the full range you just practiced.
          </p>

          <h2 id="safety-limits">Know when to scale back or ask a clinician</h2>
          <p>
            Move strictly within pain-free range. Stop immediately and seek medical evaluation for radiating leg pain, numbness, sudden weakness, unexplained swelling, or sharp joint pinching that lingers after the routine.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/26642915/" target="_blank" rel="noopener noreferrer">Behm et al. (2016), Appl Physiol Nutr Metab — Acute effects of muscle stretching on ROM &amp; performance (PMID 26642915)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/26618062/" target="_blank" rel="noopener noreferrer">Cheatham et al. (2015), Int J Sports Phys Ther — Self-myofascial release and joint ROM (PMID 26618062)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/22579072/" target="_blank" rel="noopener noreferrer">Taylor et al. (2012), J Am Med Dir Assoc — 1-year RCT of mind-body movement vs. stretching (PMID 22579072)</a></li>
          </ul>

          <ArticleFunnelStack silo="longevity" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
