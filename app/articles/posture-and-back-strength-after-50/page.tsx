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
import ParallaxStoryBanner from '@/components/articles/ParallaxStoryBanner';
import { faqPageSchema, medicalWebPageSchema, pageMetadata, SITE_ORIGIN, speakableSchema } from '@/lib/seo';

const path = '/articles/posture-and-back-strength-after-50';
const pageTitle = 'Back & Posture Strength After 50: Evidence & 3 Core Movements';
const headline = 'Back and posture strength after 50: evidence-based training for upright mobility';
const description =
  'What randomized trials show about spine-strengthening exercise, age-related hyperkyphosis, protein needs (1.0–1.2 g/kg/day), and three joint-friendly back and core movements after 50.';
const heroUrl = `${SITE_ORIGIN}/images/articles/posture-and-back-strength-after-50.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'posture and back strength after 50',
    'exercises for posture over 50',
    'age related hyperkyphosis exercise',
    'resistance band back exercises seniors',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Adult in late 50s performing a standing resistance-band pull-apart in morning daylight' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Adult in late 50s performing a standing resistance-band pull-apart in morning daylight' }],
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
  about: 'Age-related hyperkyphosis, posterior chain strength, and protein intake after age 50',
});

const faqItems = [
  {
    question: 'Can exercise actually improve rounded upper-back posture after age 60?',
    answer:
      'Yes, to a measurable degree in many community-dwelling adults. In the 6-month SHEAF randomized controlled trial (99 adults ages 60 to 88, PMID 28689306), supervised spine-strengthening exercise and posture training three times weekly reduced both radiographic Cobb angle and clinical measures of thoracic kyphosis compared with health education controls.',
  },
  {
    question: 'Which muscles matter most for upright posture and spinal stability?',
    answer:
      'Clinicians typically prioritize three complementary groups: the latissimus dorsi and mid-back retractors for pulling force and shoulder depression, the posterior deltoids and upper-back extensors to counter forward rounding, and the deep core musculature to resist unwanted spinal twisting and flexing during daily reaching and lifting.',
  },
  {
    question: 'How much daily protein supports muscle preservation after 50?',
    answer:
      'The ESPEN Expert Group (Deutz et al., 2014, PMID 24814383) recommends at least 1.0 to 1.2 g of protein per kg of body weight per day for healthy older adults (about 0.45 to 0.54 g/lb), paired with regular resistance exercise. Older adults with acute or chronic illness often require 1.2 to 1.5 g/kg/day under medical supervision.',
  },
  {
    question: 'When should someone check with a clinician before starting back exercises?',
    answer:
      'Adults with known osteoporosis, prior vertebral compression fractures, new radiating arm or leg pain, numbness, or unexplained balance loss should be evaluated by a physician or physical therapist before adding loaded spinal movements. Gentle, neutral-spine resistance-band work is generally easier to control than heavy axial loading.',
  },
];

const toc = [
  { id: 'why-posture-changes', label: 'Why posture shifts with age' },
  { id: 'three-movements', label: '3 joint-friendly movements' },
  { id: 'protein-pairing', label: 'Pairing training with protein' },
  { id: 'limitations', label: 'Study limitations & safety' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function PostureBackStrengthPage() {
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
              <BreadcrumbItem><BreadcrumbPage>Back &amp; Posture Strength 50+</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Healthy aging &amp; strength · Updated January 2, 2027</p>
              <h1><em>Back &amp; posture</em> strength after 50: three movements that protect mobility</h1>
              <p className="page-lead">
                Age-related forward rounding is not merely cosmetic — clinical reviews link exaggerated thoracic curvature with lower physical performance and reduced daily independence. Here is what randomized trials support.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/protein-intake-calculator" variant="primary" size="md" arrow>
                  Protein Intake Calculator
                </BeButton>
                <BeButton href="/atlas" variant="secondary" size="md">
                  Explore 3D Muscle Atlas
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/posture-and-back-strength-after-50.jpg"
                alt="Healthy adult in late 50s performing a standing resistance-band pull-apart in a bright architectural home studio"
                width={1200}
                height={675}
                style={{ width: '100%', height: 'auto', borderRadius: '6px', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <aside className="article-aside">
          <ArticleToc items={toc} />
        </aside>
        <article className="article-body">
          <AffiliateDisclosure />
          <ArticleTakeawayBox label="Answer-First Summary">
            <p>
              Targeted upper-back and core resistance training improves upright posture in older adults. In a 6-month randomized trial of 99 adults ages 60 to 88 (SHEAF, PMID 28689306), supervised spine-strengthening and posture training reduced radiographic and clinical thoracic kyphosis. Pairing training with adequate daily protein (1.0–1.2 g/kg/day, PMID 24814383) supports muscle maintenance.
            </p>
          </ArticleTakeawayBox>

          <h2 id="why-posture-changes">Why upper-back strength and posture shift after 50</h2>
          <p>
            Clinical reviews of age-related hyperkyphosis — an exaggerated forward curve of the upper spine — note that progressive thoracic rounding reflects several overlapping factors: degenerative disc changes, reduced bone mass, vertebral compression fractures, and gradual loss of spinal extensor and upper-back muscle strength (Katzman et al., 2010, PMID 20511692).
          </p>
          <p>
            Rather than stretching harder or forcing shoulders back temporarily, durable posture relies on neuromuscular strength across the posterior chain and deep trunk stabilizers so the torso stays stacked comfortably during walking, carrying groceries, and standing from a chair.
          </p>

          <h2 id="three-movements">Three joint-friendly movements (posterior chain &amp; deep core)</h2>
          <ParallaxStoryBanner
            title="How three muscle groups share the load"
            subtitle="Posterior chain and deep trunk support for upright posture without heavy axial spinal loading."
            layers={[
              {
                tag: 'Lats · Spinal Support',
                heading: 'Seated resistance-band row',
                detail: 'Builds pulling strength along the sides of the torso while keeping the lower back calm and neutral.',
                accent: '#35FF5C',
              },
              {
                tag: 'Rear Delts · Thoracic Openness',
                heading: 'Standing band pull-apart',
                detail: 'Counters rounded shoulders and trains upper-back scapular control without heavy overhead loading.',
                accent: '#FF9A1F',
              },
              {
                tag: 'Deep Core · Anti-Rotation',
                heading: 'Controlled anti-rotation press',
                detail: 'Stiffens the trunk gently against twisting forces, supporting steady balance on stairs and uneven curbs.',
                accent: '#2CF0D0',
              },
            ]}
            ctaLabel="Inspect Muscle 50+ in 3D Atlas"
            ctaHref="/atlas"
          />

          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="50+ back and posture progression table">
              <table>
                <thead>
                  <tr><th>Movement</th><th>Primary muscle group</th><th>Starting dose</th><th>Tempo &amp; form cue</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Seated resistance-band row</strong></td>
                    <td>Latissimus dorsi &amp; mid-back</td>
                    <td>2–3 sets × 10–12 reps</td>
                    <td>2 s pull, 1 s pause, 3 s return; keep ribs stacked over pelvis</td>
                  </tr>
                  <tr>
                    <td><strong>Standing band pull-apart</strong></td>
                    <td>Posterior deltoids &amp; upper back</td>
                    <td>2–3 sets × 12–15 reps</td>
                    <td>Soft elbows, glide shoulder blades gently back and down; avoid shrugging</td>
                  </tr>
                  <tr>
                    <td><strong>Standing anti-rotation press</strong></td>
                    <td>Deep core &amp; obliques</td>
                    <td>2 sets × 8–10 reps / side</td>
                    <td>Press band straight out at chest height, hold 2 s without torso twist</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p>
            Begin with light elastic resistance and focus on smooth, pain-free control. In the SHEAF randomized trial (PMID 28689306), supervised sessions lasted 1 hour three times per week for 6 months; even shorter 15–20 minute home blocks performed consistently two to three non-consecutive days per week build foundational endurance before progressing band tension.
          </p>

          <InlineToolCTA
            silo="longevity"
            title="Pair resistance training with your daily protein target"
            description="Estimate evidence-informed daily protein grams using US pounds or kilograms inside our browser-only calculator."
            ctaLabel="Open Protein Intake Calculator"
            href="/calculators/protein-intake-calculator"
          />

          <h2 id="protein-pairing">Why strength alone misses half the equation</h2>
          <p>
            Skeletal muscle shows reduced sensitivity to dietary amino acids with advancing age — often called anabolic resistance. The ESPEN Expert Group (Deutz et al., 2014, PMID 24814383) therefore advises healthy older adults to combine daily physical or resistance activity with at least <strong>1.0 to 1.2 g protein/kg body weight/day</strong> (for a 165 lb / 75 kg adult, roughly 75–90 g/day), rising to <strong>1.2–1.5 g/kg/day</strong> during acute or chronic illness when cleared by a clinician (especially if chronic kidney disease is present).
          </p>
          <p>
            For broader functional context, pair upper-back strength work with our <Link href="/tools/check-ins/muscle-function">private SARC-F muscle function check-in</Link> and see how progressive resistance continues to help even in later decades in our <Link href="/articles/strength-training-after-80">strength training after 80 review</Link>.
          </p>

          <h2 id="limitations">Study limitations &amp; clinical safety notes</h2>
          <p>
            In the SHEAF trial (n = 99; 71 women and 28 men, mean age 70.6 years, baseline Cobb angle 57.4°), the intervention was delivered in person by a physical therapist over 6 months — home unsupervised resistance-band routines are safe and accessible, but have smaller direct radiographic trial data for Cobb angle change. Anyone with diagnosed osteoporosis, prior spinal fracture, sudden height loss, or neurological symptoms should consult a physician or physical therapist before beginning a new spine-strengthening routine.
          </p>
          <p>
            <strong>Educational notice:</strong> This guide summarizes peer-reviewed research for educational purposes and is not individualized physical therapy, diagnosis, or medical advice.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/28689306/" target="_blank" rel="noopener noreferrer">Katzman et al. (2017), Osteoporos Int — Study of Hyperkyphosis, Exercise, and Function (SHEAF) RCT (PMID 28689306)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/20511692/" target="_blank" rel="noopener noreferrer">Katzman et al. (2010), J Orthop Sports Phys Ther — Age-related hyperkyphosis: causes, consequences, and management (PMID 20511692)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/24814383/" target="_blank" rel="noopener noreferrer">Deutz et al. (2014), Clin Nutr — Protein intake and exercise for optimal muscle function with aging (ESPEN Expert Group, PMID 24814383)</a></li>
          </ul>

          <ArticleFunnelStack silo="longevity" slot="supplements" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
