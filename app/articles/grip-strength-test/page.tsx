import Link from '@/components/site/research-link';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleToc from '@/components/editorial/ArticleToc';
import { medicalWebPageSchema, pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import styles from './article.module.css';

const path = '/articles/grip-strength-test';
const url = SITE_ORIGIN + path;
const title = 'Grip Strength Test vs. Opening a Jar';
const headline = 'Is opening a jar a grip strength test?';
const description = 'What does a grip strength test measure? See why a jar can fool you, how to compare two grip readings and which everyday changes to discuss with a doctor.';
const published = '2026-12-31T00:53:00+03:00';
const image = SITE_ORIGIN + '/media/grip/grip-strength-test.jpg';
const alt = 'A father and his daughter exchange a look over a stubborn jar of strawberry jam.';
const transcript = 'Is Dad getting weaker? He couldn’t open the jam. He used to open every jar for me. My turn. Nope. Grip strength can fade with age. But one stuck lid isn’t a grip strength test. You have to squeeze and twist. Here’s what I’d ask Dad. Is the same bag of groceries getting harder to carry? If everyday tasks keep getting harder, talk to your doctor. This one took both of us.';
const references = [
  ["Carse et al.", "Forces at the lid · 2011", "https://pubmed.ncbi.nlm.nih.gov/21212013/"],
  ["CDC / NCHS", "Grip protocol · §§ 3.4.2–3.4.6", "https://wwwn.cdc.gov/nchs/data/nhanes/public/2013/manuals/Muscle_Strength_2013.pdf"],
  ["NHANES", "Combined grip strength · MGDCGSZ", "https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2013/DataFiles/MGX_H.htm"],
  ["Dodds et al.", "Grip across the life course · 2014", "https://pubmed.ncbi.nlm.nih.gov/25474696/"],
  ["MedlinePlus", "Weakness and when to seek care", "https://medlineplus.gov/ency/article/003174.htm"],
  ["CDC", "Signs and symptoms of stroke", "https://www.cdc.gov/stroke/signs-symptoms/index.html"],
  ["Saint Louis University", "SARC-F questionnaire", "https://www.slu.edu/medicine/internal-medicine/geriatric-medicine/aging-successfully/-pdf/rapid-geriatric-assessment.pdf"],
];

export const metadata = pageMetadata(title, description, path, {
  openGraph: {
    type: 'article',
    publishedTime: published,
    modifiedTime: published,
    section: 'Healthy Aging',
    images: [{ url: image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', images: [{ url: image, alt }] },
});

const publisher = { '@id': SITE_ORIGIN + '/#organization', '@type': 'Organization', name: 'Gerontology.app', url: SITE_ORIGIN + '/' };
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...medicalWebPageSchema({ title: headline, description, path, datePublished: published }),
      dateModified: published,
      mainEntity: { '@id': url + '#article' },
      breadcrumb: { '@id': url + '#breadcrumbs' },
      primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
    },
    {
      '@type': 'Article', '@id': url + '#article', headline, description, url,
      mainEntityOfPage: { '@id': url + '#medicalwebpage' },
      inLanguage: 'en-US', articleSection: 'Healthy Aging', image: [image],
      datePublished: published, dateModified: published,
      author: publisher, publisher, citation: references.map(([, , link]) => link),
      video: { '@id': url + '#sunday-jam' },
    },
    {
      '@type': 'VideoObject', '@id': url + '#sunday-jam',
      name: 'Sunday Jam: Is Dad getting weaker?',
      description: 'A father and daughter try to open the same jam jar and discover why a stuck lid cannot measure grip strength.',
      thumbnailUrl: SITE_ORIGIN + '/media/grip/cover.jpg',
      contentUrl: SITE_ORIGIN + '/media/grip/sunday-jam.mp4',
      uploadDate: published, duration: 'PT39.5S', inLanguage: 'en-US', publisher, transcript,
    },
    {
      '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN + '/' },
        { '@type': 'ListItem', position: 2, name: 'Healthy Aging', item: SITE_ORIGIN + '/healthy-aging' },
        { '@type': 'ListItem', position: 3, name: 'Grip strength test', item: url },
      ],
    },
  ],
};

const toc = [
  { id: 'breakfast', label: 'The stubborn lid' },
  { id: 'dynamometer', label: 'How the test works' },
  { id: 'results', label: 'Reading your result' },
  { id: 'aging', label: 'Grip and age' },
  { id: 'daily-life', label: 'What to tell a doctor' },
  { id: 'at-home', label: 'The muscle check-in' },
  { id: 'sources', label: 'Sources' },
];

export default function GripStrengthTest() {
  return (
    <main id="main" className="inner-page article-editorial">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <ArticleReadingProgress />
      <article>
        <header className="page-hero article-hero-compact">
          <div className="container">
            <Breadcrumb className="page-breadcrumbs">
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/healthy-aging">Healthy Aging</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>Grip strength test</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className={styles.hero}>
              <div>
                <p className="eyebrow">Muscle &amp; aging</p>
                <h1>{headline}</h1>
                <p className="page-lead">No. A grip strength test measures how hard you can squeeze a handle. Opening a jar also takes a twist and a steady hand on the glass. One stubborn lid tells you very little about aging. If carrying the same bag of groceries keeps getting harder, tell your doctor what’s changed.</p>
                <div className={styles.byline}>Gerontology.app · Last updated <time dateTime={published}>December 31, 2026</time></div>
                <div className={styles.actions}>
                  <a href="#results" className={styles.action}>How to read your result</a>
                  <a href="#at-home" className="text-link">Muscle function check-in</a>
                </div>
              </div>
              <div className={styles.short} id="sunday-jam">
                <video controls playsInline preload="none" poster="/media/grip/cover.jpg" width="1080" height="1920" aria-label="Sunday Jam, an animated story about grip strength">
                  <source media="(max-width: 640px)" src="/media/grip/sunday-jam-mobile.mp4" type="video/mp4" />
                  <source src="/media/grip/sunday-jam.mp4" type="video/mp4" />
                  <track kind="captions" src="/media/grip/sunday-jam.vtt" srcLang="en" label="English" />
                  <a href="/media/grip/sunday-jam.mp4">Watch Sunday Jam</a>
                </video>
                <details>
                  <summary>Sunday Jam · Transcript</summary>
                  <p>{transcript}</p>
                  <p>After both fail to open the jar, Dad steadies the glass and his daughter twists the lid. It pops. They grin at each other over toast, both sporting strawberry jam mustaches. A phone opens Health Check-Ins, then Muscle function, at gerontology.app.</p>
                </details>
              </div>
            </div>
          </div>
        </header>

        <div className="container page-main-content">
          <div className="article-layout">
            <ArticleToc items={toc} resources={
              <Link className="aside-resource" href="/tools/check-ins/muscle-function">
                Muscle function check-in
                <small>Five questions about everyday tasks</small>
              </Link>
            } />
            <div className="article-copy">
              <section className="article-section" id="breakfast">
                <h2>Dad used to open every jar</h2>
                <p>The daughter in <em>Sunday Jam</em> knows exactly what’s about to happen. Her dad has slid the jam across the breakfast table. For once, she’ll open it for him.</p>
                <p>She tries. She looks at him. The lid hasn’t moved.</p>
                <p>For a moment she’d been wondering if her dad was getting weaker. Now she has a question about the jar. When he holds the glass and she turns the lid, they hear the pop.</p>
                <p><strong>Nobody got stronger over breakfast.</strong> They split the job.</p>
              </section>
              <section className="article-section" id="lid">
                <h2>Why a lid can fool you</h2>
                <p>Think about where your hands go. One keeps the jar from spinning. The other grips the rim, presses down and turns. A squeeze alone won’t turn the lid.</p>
                <p>In a <a href="https://pubmed.ncbi.nlm.nih.gov/21212013/">study of jar opening</a>, researchers measured the squeeze, the downward pressure and the twist separately. The older adults squeezed less hard on average, yet used about <strong>40% of their maximum grip</strong>, compared with <strong>27%</strong> for the younger adults.</p>
                <p>The same job can take a bigger share of someone’s available strength. Those percentages describe two groups using that device. They don’t give you a cutoff for deciding whose grip is weak.</p>
              </section>
              <section className="article-section" id="dynamometer">
                <h2>What happens during a grip strength test?</h2>
                <p>An examiner adjusts a handheld device called a <strong>dynamometer</strong> to fit your hand. You squeeze the handle while the device records the force. The examiner may ask for several tries with a rest in between.</p>
                <figure className={styles.motion}>
                  <video controls playsInline muted preload="none" width="540" height="540" poster="/media/grip/turn.jpg" src="/media/grip/squeeze-and-turn.mp4" aria-label="Silent animation of a grip test and a jar lid" aria-describedby="squeeze-and-turn" />
                  <figcaption id="squeeze-and-turn">A hand squeezes a dynamometer handle. On the jar, the hand has to turn the lid, too.</figcaption>
                </figure>
                <p>In the <a href="https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2013/DataFiles/MGX_H.htm">2013–14 US National Health and Nutrition Examination Survey</a>, people practiced first. They made three attempts per hand, alternating sides and resting a minute before using the same hand again. The survey reported a combined result by adding the best reading from each hand. Your clinic may report each hand separately.</p>
              </section>
              <section className="article-section" id="results">
                <h2>Two numbers that look like bad news</h2>
                <p>Imagine you have two printouts. One says <strong>50 kg</strong>. The other says <strong>26 kg</strong>. Did your grip really drop by half?</p>
                <div className={styles.comparison}>
                <table aria-label="Illustrative readings from the same visit">
                <thead>
                <tr>
                <th scope="col">What the report shows</th>
                <th scope="col">How to read it</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                <td>Right hand · 26 kg (57 lb)</td>
                <td>Best squeeze with the right hand</td>
                </tr>
                <tr>
                <td>Left hand · 24 kg (53 lb)</td>
                <td>Best squeeze with the left hand</td>
                </tr>
                <tr>
                <td>Combined · 50 kg (110 lb)</td>
                <td>Both best readings added together</td>
                </tr>
                </tbody>
                </table>
                </div>
                <p>All three numbers could come from <strong>the same visit</strong>. These are made-up readings to show the arithmetic. They tell you nothing about what your own grip should be.</p>
                <p>Before comparing visits, find the hand, the units and the way the result was calculated. If one report gives an average and the other gives the strongest squeeze, ask for the individual readings.</p>
              </section>
              <section className="article-section" id="aging">
                <h2>What does age have to do with it?</h2>
                <p><a href="https://pubmed.ncbi.nlm.nih.gov/25474696/">Researchers pooled 12 British studies</a> involving 49,964 people. Average grip strength was fairly steady through much of adulthood and declined from about midlife onward. The researchers compared people of different ages. That curve can’t tell you how much strength one person has lost since last year.</p>
              </section>
              <section className="article-section" id="daily-life">
                <h2>A better question for Dad</h2>
                <div className={styles.groceries}><div>
                <blockquote>
                <p>“Is the same bag of groceries getting harder to carry?”</p>
                </blockquote>
                <p>Give him room to answer. Maybe the store switched to bags with thin handles. Maybe he’s been making two trips from the car for weeks because his right hand hurts. Those lead to very different conversations.</p>
                </div><img src="/media/grip/bag.jpg" alt="A hand carries a grocery bag with bread and vegetables." loading="lazy" width="760" height="760" /></div>
                <p>If you’ve noticed a change in your own hands, describe something you already do. There’s no reason to lift a heavy bag or wrestle with a lid to find out.</p>
                <aside className={styles.note}>
                <h3>A note to bring to an appointment</h3>
                <ul className="editorial-points">
                <li><strong>The task.</strong> What could you do comfortably before? What do you do differently now?</li>
                <li><strong>Timing.</strong> When did you first notice it? How often does it happen?</li>
                <li><strong>What you feel.</strong> Which hand is affected? Is there pain, numbness or a feeling of weakness?</li>
                </ul>
                <p>For example, “For the past month, I’ve had to set the milk down halfway from the car. My right hand aches. I used to carry it all the way in.”</p>
                </aside>
                <p><strong>Talk to a clinician</strong> about <a href="https://medlineplus.gov/ency/article/003174.htm">weakness that persists without a clear explanation</a> or everyday tasks that keep getting harder.</p>
                <p><strong>Sudden weakness is different.</strong> Sudden weakness or numbness of the face, arm or leg, especially on one side, can signal a stroke. In the US, <a href="https://www.cdc.gov/stroke/signs-symptoms/index.html">call 911 immediately</a>. Don’t wait to see if it passes.</p>
              </section>
              <section className="article-section" id="at-home">
                <h2>What can you check at home?</h2>
                <p>You can notice changes in familiar tasks. To get a grip reading in pounds or kilograms, you need an instrument that measures force. A stopwatch, a jar or a questionnaire won’t give you that number.</p>
                <p>If you’re wondering about more than your hands, the five <a href="https://www.slu.edu/medicine/internal-medicine/geriatric-medicine/aging-successfully/-pdf/rapid-geriatric-assessment.pdf">SARC-F questions</a> cover carrying, walking, getting up, stairs and falls. Here’s the first question from the check-in you saw in the film.</p>
                <aside className={styles.check}>
                  <blockquote>How much difficulty do you have in lifting and carrying 10 pounds?</blockquote>
                  <Link href="/tools/check-ins/muscle-function" className={styles.action}>Open the muscle function check-in</Link>
                </aside>
                <p>Answer from your usual experience. You don’t need to lift 10 pounds (about 4.5 kg) to answer. Your responses stay in your browser. This screening tool can help you describe difficulties to a clinician. It cannot measure grip or diagnose muscle loss.</p>
              </section>
              <section className="article-section" id="comparison">
                <h2>Which one answers your question?</h2>
                <div className={styles.comparison}>
                <table aria-label="Which method to use for each question">
                <thead>
                <tr>
                <th scope="col">Your question</th>
                <th scope="col">What can help</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                <td>Was this particular lid hard to turn?</td>
                <td>Watching how the job changed when you shared it</td>
                </tr>
                <tr>
                <td>How strong is my grip?</td>
                <td>A dynamometer reading for that hand</td>
                </tr>
                <tr>
                <td>Is daily life getting harder?</td>
                <td>Examples over time and the five-question check-in</td>
                </tr>
                </tbody>
                </table>
                </div>
                <p>If getting out of a chair is the part that caught your attention, our guide to <Link className="text-link" href="/articles/strength-training-after-80">strength training after 80</Link> looks at what researchers learned from older adults. For a separate question about blood tests, the <Link className="text-link" href="/calculators/phenoage-biological-age-calculator">PhenoAge calculator</Link> uses lab results and age. Grip strength isn’t one of its inputs.</p>
              </section>
              <section id="sources" className="article-section">
                <h2>Sources</h2>
                <ul className="editorial-points">
                  {references.map(([label, detail, link]) => (
                    <li key={link}><a href={link}>{label} · {detail}</a></li>
                  ))}
                </ul>
                <p className={styles.disclaimer}>
                  The family in Sunday Jam is fictional. This guide is for education and cannot diagnose a condition or recommend treatment.{' '}
                  <Link href="/medical-disclaimer">Medical disclaimer</Link>
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
