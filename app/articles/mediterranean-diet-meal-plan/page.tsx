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

const path = '/articles/mediterranean-diet-meal-plan';
const pageTitle = 'Mediterranean Diet Meal Plan: 7-Day US Grocery Guide';
const headline = 'Mediterranean diet meal plan: 7 practical days backed by PREDIMED evidence';
const description =
  'A realistic 7-day Mediterranean diet meal plan built for US grocery stores — pairing extra-virgin olive oil, fish, beans, and protein with PREDIMED trial data.';
const heroUrl = `${SITE_ORIGIN}/images/articles/mediterranean-diet-meal-plan.jpg`;

const baseMetadata = pageMetadata(pageTitle, description, path);

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    'mediterranean diet meal plan',
    '7 day mediterranean meal plan',
    'predimed olive oil nuts diet',
    'anti inflammatory grocery list',
  ],
  openGraph: {
    ...baseMetadata.openGraph,
    type: 'article',
    publishedTime: '2027-01-02T00:00:00Z',
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Ceramic bowl of extra-virgin olive oil with walnuts, figs, cherry tomatoes, sourdough, and rosemary' }],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [{ url: heroUrl, width: 1200, height: 675, alt: 'Ceramic bowl of extra-virgin olive oil with walnuts, figs, cherry tomatoes, sourdough, and rosemary' }],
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
  about: 'Mediterranean dietary pattern meal planning and cardiometabolic outcomes',
});

const faqItems = [
  {
    question: 'What did the republished 2018 PREDIMED trial actually find?',
    answer:
      'In the corrected 2018 New England Journal of Medicine republication (PMID 29897866), adults at high cardiovascular risk assigned to a Mediterranean diet supplemented with extra-virgin olive oil or mixed nuts experienced roughly 30% fewer major cardiovascular events compared with a lower-fat advice control group.',
  },
  {
    question: 'Can you hit high daily protein on a Mediterranean meal plan?',
    answer:
      'Yes. Pair Greek yogurt, eggs, canned sardines or salmon, chicken breast, lentils, and tofu with olive oil and vegetables so each meal lands near 25–35 g of protein while preserving fiber.',
  },
  {
    question: 'Do I have to drink red wine on the Mediterranean diet?',
    answer:
      'No. Contemporary cardiology guidance does not recommend starting alcohol for heart health. Skip the wine and focus on olive oil, legumes, vegetables, nuts, and oily fish.',
  },
  {
    question: 'How fast do metabolic markers like triglycerides respond?',
    answer:
      'In a meta-analysis of 50 studies (PMID 21392646), adherence to a Mediterranean pattern improved waist circumference, triglycerides, HDL cholesterol, blood pressure, and fasting glucose — changes clinicians often track every 3 to 6 months.',
  },
];

const toc = [
  { id: 'predimed-evidence', label: 'What PREDIMED actually proved' },
  { id: 'seven-day-plan', label: '7-day US grocery meal plan' },
  { id: 'pantry-staples', label: 'Budget-friendly US staples' },
  { id: 'tracking-markers', label: 'Lab markers worth tracking' },
  { id: 'faq', label: 'Frequently asked questions' },
];

export default function MediterraneanDietMealPlanPage() {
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
              <BreadcrumbItem><BreadcrumbPage>Mediterranean Diet Meal Plan</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="page-hero-grid">
            <div>
              <p className="eyebrow">Diets &amp; Gut Health · Updated January 2, 2027</p>
              <h1><em>Mediterranean diet</em> meal plan: 7 practical days for US kitchens</h1>
              <p className="page-lead">
                A realistic weekly template built around everyday US grocery items — balancing extra-virgin olive oil, legumes, fish, and high-fiber greens with enough protein to protect muscle after 40.
              </p>
              <div className="article-hero-actions">
                <BeButton href="/calculators/protein-intake-calculator" variant="primary" size="md" arrow>
                  Calculate Daily Protein Target
                </BeButton>
                <BeButton href="/articles/triglyceride-to-hdl-ratio-explained" variant="secondary" size="md">
                  Check TG/HDL Ratio Guide
                </BeButton>
              </div>
            </div>
            <div className="page-hero-art">
              <img
                src="/images/articles/mediterranean-diet-meal-plan.jpg"
                alt="Ceramic bowl of extra-virgin olive oil with walnuts, figs, cherry tomatoes, sourdough, and rosemary"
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
              A Mediterranean diet centers on extra-virgin olive oil, vegetables, beans, whole grains, nuts, and fish — with minimal ultra-processed foods. In the republished 2018 PREDIMED trial (PMID 29897866), olive-oil- and nut-enriched Mediterranean diets cut major cardiovascular events by ~30% in high-risk adults. Keep protein high (25–35 g per meal) for muscle health.
            </p>
          </ArticleTakeawayBox>

          <h2 id="predimed-evidence">Why the Mediterranean pattern leads clinical trials</h2>
          <p>
            Unlike short-lived fad diets, the Mediterranean pattern has both large randomized event trials and long-term cohort consistency. The republished 2018 PREDIMED analysis (PMID 29897866 — correcting minor randomization issues from the original 2013 paper) confirmed lower cardiovascular event rates when participants swapped refined fats for extra-virgin olive oil or mixed tree nuts.
          </p>
          <p>
            A separate meta-analysis of 50 studies in the Journal of the American College of Cardiology (PMID 21392646) linked higher Mediterranean adherence scores to lower triglycerides, blood pressure, fasting glucose, and waist circumference.
          </p>

          <h2 id="seven-day-plan">Practical 7-day Mediterranean meal plan (US groceries)</h2>
          <div className="article-table-wrap">
            <div className="article-table-scroll" tabIndex={0} role="region" aria-label="7-day Mediterranean diet meal plan table">
              <table>
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Breakfast (~25–30g protein)</th>
                    <th>Lunch</th>
                    <th>Dinner</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Mon</strong></td>
                    <td>Plain Greek yogurt, walnuts, berries, chia</td>
                    <td>Lentil &amp; spinach soup + olive oil drizzle</td>
                    <td>Baked salmon, lemon broccoli, farro</td>
                  </tr>
                  <tr>
                    <td><strong>Tue</strong></td>
                    <td>2 eggs + egg whites, sautéed tomatoes, sourdough</td>
                    <td>Chickpea-cucumber-feta salad, tahini lemon</td>
                    <td>Herb chicken thighs, roasted zucchini, quinoa</td>
                  </tr>
                  <tr>
                    <td><strong>Wed</strong></td>
                    <td>Steel-cut oats, almond butter, ground flax, Greek yogurt side</td>
                    <td>Tuna packed in olive oil over arugula &amp; white beans</td>
                    <td>Shrimp, garlic cherry tomatoes, whole-wheat pasta</td>
                  </tr>
                  <tr>
                    <td><strong>Thu</strong></td>
                    <td>Cottage cheese bowl, sliced pear, pumpkin seeds</td>
                    <td>Leftover herb chicken + roasted vegetables wrap</td>
                    <td>Baked cod, white-bean mash, garlicky kale</td>
                  </tr>
                  <tr>
                    <td><strong>Fri</strong></td>
                    <td>Spinach-mushroom omelet + avocado</td>
                    <td>Farro bowl with roasted chickpeas, olives &amp; hummus</td>
                    <td>Turkey-oregano meatballs, tomato sauce, greens</td>
                  </tr>
                  <tr>
                    <td><strong>Sat</strong></td>
                    <td>Greek yogurt parfait, figs or apple, pistachios</td>
                    <td>Sardines on whole-grain toast with tomato &amp; capers</td>
                    <td>Grilled sea bass or trout, sweet potato, salad</td>
                  </tr>
                  <tr>
                    <td><strong>Sun</strong></td>
                    <td>Poached eggs over wilted greens &amp; cannellini beans</td>
                    <td>Simple minestrone + side mixed green salad</td>
                    <td>Roast chicken, lemon carrots, herbed barley</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <InlineToolCTA
            silo="longevity"
            title="Hit your exact protein target inside this meal plan"
            description="Estimate grams of protein per day based on body weight (lbs or kg) and activity level — free and in-browser."
            ctaLabel="Open Protein Calculator"
            href="/calculators/protein-intake-calculator"
          />

          <h2 id="pantry-staples">High-impact pantry swaps (zero specialty shopping)</h2>
          <p>
            Start simple: buy one cold-pressed extra-virgin olive oil in a dark bottle, canned chickpeas and lentils, frozen wild berries, raw walnuts or almonds, plain unsweetened Greek yogurt, and tinned salmon or sardines. These six staples keep prep time under 20 minutes and make weekday consistency effortless.
          </p>

          <h2 id="tracking-markers">Markers worth re-checking after 90 days</h2>
          <p>
            Instead of obsessing over daily scale swings, ask your clinician to track trends in triglycerides, HDL cholesterol (see our <Link href="/articles/triglyceride-to-hdl-ratio-explained">TG/HDL ratio guide</Link>), ApoB, fasting glucose or HbA1c, and waist circumference.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <BeFaqAccordion items={faqItems} />

          <h2>Primary peer-reviewed sources</h2>
          <ul>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/29897866/" target="_blank" rel="noopener noreferrer">Estruch et al. (2018), N Engl J Med — PREDIMED Primary Prevention of CVD (republished, PMID 29897866)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/21392646/" target="_blank" rel="noopener noreferrer">Kastorini et al. (2011), J Am Coll Cardiol — Mediterranean diet &amp; metabolic syndrome meta-analysis (PMID 21392646)</a></li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/22905215/" target="_blank" rel="noopener noreferrer">Martínez-González et al. (2012), PLoS One — 14-item Mediterranean diet screener (PMID 22905215)</a></li>
          </ul>

          <ArticleFunnelStack silo="longevity" slot="blood_panel" sourcePath={path} />
        </article>
      </div>
    </main>
  );
}
