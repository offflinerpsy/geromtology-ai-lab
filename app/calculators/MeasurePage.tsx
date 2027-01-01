import { DocumentLink as Link } from '@/components/site/research-link';
import { calculators, type Measurement } from '@/lib/calculators';
import { canonicalUrl, faqPageSchema, speakableSchema, webApplicationSchema } from '@/lib/seo';
import { publishedGuides } from '@/lib/guide-calendar';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import Inputs from './Inputs';
import styles from './measure.module.css';

export default function MeasurePage({ kind }: { kind: Measurement }) {
  const item = calculators[kind];
  const { name, summary, path, faq, sources, image, aiQuestion } = item;
  const guide = (kind === 'lipids' || kind === 'nonHdl') && publishedGuides().find(g => g.slug === 'lipoprotein-a-test');
  const schema = [
    { ...webApplicationSchema({ name, path, description: summary, image }), speakable: speakableSchema(['h1', 'header p']) },
    faqPageSchema(faq),
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ['Tools', '/tools'], [name, path]].map(([label, href], i) =>
        ({ '@type': 'ListItem', position: i + 1, name: label, item: canonicalUrl(href) })),
    },
  ];
  return <main id="main" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/tools">Tools</Link></nav>
    <div className={styles.grid}>
      <header>
        <h1>{name}</h1>
        <p>{summary}</p>
        <p>{item.limit}</p>
        <p><Link href={'/laboratory/ask?q=' + encodeURIComponent(aiQuestion)}>Ask AI Evidence Copilot about this marker (PubMed sources) →</Link></p>
      </header>
      <Inputs kind={kind}/>
    </div>
    <article>
      <h2>How to read your result</h2>
      <p>{item.method}</p>
      <table><thead><tr>{item.columns.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
        <tbody>{item.rows.map(row => <tr key={row[0]}>{row.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
      </table>
      {faq.map(f => <section key={f.question}><h2>{f.question}</h2><p>{f.answer}</p></section>)}
      <h2>Sources</h2>
      {sources.map(([href, title]) => <a key={href} href={href}>{title}</a>)}
      <h2>Related tools and guides</h2>
      {item.links.map(([href, title]) => <a key={href} href={href}>{title}</a>)}
      {guide && <a href={'/articles/' + guide.slug}>{guide.title}</a>}
    </article>
    <ArticleFunnelStack silo={kind === 'lipids' || kind === 'nonHdl' ? 'tests' : 'longevity'} slot="blood_panel" sourcePath={path}/>
  </main>;
}
