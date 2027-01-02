import Link from '@/components/site/research-link';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import ArticleReadingProgress from '@/components/editorial/ArticleReadingProgress';
import ArticleToc from '@/components/editorial/ArticleToc';
import BeFaqAccordion from '@/components/hubs/BeFaqAccordion';
import GuideSocialBridge from '@/components/editorial/GuideSocialBridge';
import ArticleFunnelStack from '@/components/funnel/ArticleFunnelStack';
import sheet from '@/app/articles/grip-strength-test/article.module.css';
import styles from './reader.module.css';
import { notFound } from 'next/navigation';
import { findGuide, relatedGuides, hubs, type Guide } from '@/lib/guide-calendar';
import { canonicalUrl, faqPageSchema, pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import { env } from 'cloudflare:workers';
import { cache } from 'react';

export const dynamic = 'force-dynamic';

const phenoAge = '/calculators/phenoage-biological-age-calculator';
const guideTools: Record<Guide['silo'], { href: string; label: string }[]> = {
  tests: [
    { href: phenoAge, label: 'PhenoAge Blood Biomarker Calculator' },
    { href: '/tests', label: 'Compare US Lab Panels' },
    { href: '/laboratory/biomarkers', label: 'Measurement & Biomarker Methods' },
  ],
  longevity: [
    { href: phenoAge, label: 'PhenoAge Calculator' },
    { href: '/tools/check-ins', label: 'Health Check-Ins' },
  ],
  'care-planning': [
    { href: '/check-ins/aging-in-place', label: 'Aging in Place Checklist' },
    { href: '/tools/check-ins/muscle-function', label: 'Muscle Function (SARC-F) Check-In' },
  ],
};

type Props = { params: Promise<{slug: string}> };
type Block = ['h' | 'p', string] | ['check', [string, string[]]] | ['table', [string, string[][]]];
type Story = Guide & {
  h1: string; meta: string; ans: string; body: Block[]; cta: string[];
  faq: string[][]; refs: string[][]; caption: string; alt: string;
};

const getStory = cache(async (slug: string): Promise<Story> => {
  const item = findGuide(slug);
  if (!item) notFound();
  const copy = await env.DB.prepare('SELECT article FROM guide_editions WHERE edition = ?')
    .bind(item.edition).first<string>('article');
  if (!copy) throw new Error('Published guide unavailable');
  const story: Omit<Story, keyof Guide> = JSON.parse(copy);
  return { ...story, ...item };
});

export async function generateMetadata({ params }: Props) {
  const a = await getStory((await params).slug);
  const image = { url: canonicalUrl(a.image), alt: a.alt, width: a.width, height: a.height };
  return pageMetadata(a.title, a.meta, '/articles/' + a.slug, {
    openGraph: { type: 'article', publishedTime: a.publishAt, images: [image], section: a.category },
    twitter: { card: 'summary_large_image', images: [image] },
  });
}

function structuredData(a: Story) {
  const url = canonicalUrl('/articles/' + a.slug);
  const hub = hubs[a.silo];
  const organization = { '@type': 'Organization', '@id': SITE_ORIGIN + '/#organization', name: 'Gerontology.app', url: SITE_ORIGIN + '/' };
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', '@id': url + '#article',
    url, mainEntityOfPage: url, inLanguage: 'en-US', headline: a.h1, description: a.meta,
    datePublished: a.publishAt, dateModified: a.publishAt, articleSection: a.category,
    author: organization, publisher: organization,
    image: { '@type': 'ImageObject', url: canonicalUrl(a.image), width: a.width, height: a.height, caption: a.caption.replace(/\s*\[\d+\]/g, '') },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'article p'] },
    citation: a.refs.map(([,name,link]) => ({ '@type': 'CreativeWork', name, url: link })),
  };
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], [hub.name, hub.path], [a.title, url]].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: canonicalUrl(path),
    })),
  };
  const faq = faqPageSchema(a.faq.map(([question, answer]) => ({question, answer})));
  return JSON.stringify([article, breadcrumbs, faq]).replace(/</g, '\\u003c');
}

function text(str: string, id: string) {
  return str.split(/(\[\d+\])/g).map((piece,i) => {
    const match = piece.match(/^\[(\d+)\]$/);
    return match ? <a className={styles.cite} key={i} href={'#'+id+'-source-'+match[1]} aria-label={'Source '+match[1]}>{piece}</a> : piece;
  });
}

function Content({ block, id }: { block: Block; id: string }) {
  if (block[0] === 'check') {
    const [heading, items] = block[1];
    return <aside id={id+'-check'} className={sheet.note}>
      <h3>{heading}</h3>
      {items.map(item => <label className={styles.item} key={item}><input autoComplete="off" type="checkbox" /><span>{text(item,id)}</span></label>)}
    </aside>;
  }
  if (block[0] === 'table') {
    const [title, [labels, ...rows]] = block[1];
    return <div className={styles.table} id={id+'-table'}>
      <h3 id={id+'-caption'}>{text(title,id)}</h3>
      <table aria-labelledby={id+'-caption'} role="table">
        <thead role="rowgroup"><tr role="row">{labels.map(label => <th key={label} scope="col" role="columnheader">{text(label,id)}</th>)}</tr></thead>
        <tbody role="rowgroup">{rows.map(row => <tr key={row[0]} role="row">
          <th scope="row" role="rowheader"><span aria-hidden="true">{labels[0]}</span>{text(row[0],id)}</th>
          {row.slice(1).map((cell,j) => <td role="cell" key={j}><span aria-hidden="true">{labels[j+1]}</span>{text(cell,id)}</td>)}
        </tr>)}</tbody>
      </table>
    </div>;
  }
  return <p>{text(block[1],id)}</p>;
}

function Article({story: a}: {story: Story}) {
  const {id, cta} = a;
  const hub = hubs[a.silo];
  const tools = guideTools[a.silo];
  const related = relatedGuides(a);
  const strength = a.id === 'D01S01';
  const date = a.publishAt.slice(0, 10);
  const label = new Date(a.publishAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York',
  });
  const sections: {id:string; label:string; blocks:Block[]}[] = [];
  for (const block of a.body) {
    if (block[0] === 'h') sections.push({id: id+'-part-'+(sections.length+1), label:block[1], blocks:[]});
    else sections[sections.length-1].blocks.push(block);
  }
  const toc = sections.map(({id,label})=>({id,label})).concat([
    {id:id+'-faq',label:'Questions and answers'}, {id:id+'-sources',label:'Sources'}
  ]);
  return <article id={id} className={styles.story} aria-labelledby={id+'-title'}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(a) }} />
    <header className="page-hero article-hero-compact">
      <div className="container">
        <Breadcrumb className="page-breadcrumbs">
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink asChild><Link href={hub.path}>{hub.name}</Link></BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>{a.category}</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className={sheet.hero+' '+styles.hero}>
          <div className={styles.intro}>
            <h1 id={id+'-title'}>{a.h1}</h1>
            <p className="page-lead">{text(a.ans,id)}</p>
            <div className={sheet.byline}>Gerontology.app · Last updated <time dateTime={date}>{label}</time></div>
            <div className={sheet.actions}>
              <a className={sheet.action} href={'#'+id+'-table'}>See the comparison</a>
              <a className="text-link" href={'#'+id+'-check'}>Go to the checklist</a>
            </div>
          </div>
          <figure className={styles.art}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.image} width={a.width} height={a.height} fetchPriority="high" alt={a.alt} />
            <figcaption>{text(a.caption,id)}</figcaption>
          </figure>
        </div>
      </div>
    </header>
    <div className="container page-main-content">
      <div className="article-layout">
        <ArticleToc items={toc} resources={<>
          {tools.map(({href, label}) => <Link key={href} className="aside-resource" href={href}>{label}</Link>)}
          <Link className="aside-resource" href={hub.path+'#practical-guides'}>{hub.name}<small>Browse more guides</small></Link>
        </>} />
        <details className={styles.mobileToc}><summary>In this article</summary>
          <nav aria-label="In this article">{toc.map(t=><a key={t.id} href={'#'+t.id}>{t.label}</a>)}</nav>
        </details>
        <div className="article-copy">
          {sections.map(section => <section className="article-section" key={section.id} id={section.id}>
            <h2>{section.label}</h2>
            {section.blocks.map((block,i)=><Content key={i} block={block} id={id}/>)}
          </section>)}
          <section className="article-section" id={id+'-faq'}>
            <h2>Frequently asked questions</h2>
            <BeFaqAccordion
              items={a.faq.map(([question, answer]) => ({ question, answer }))}
              defaultOpenId={null}
              className="calc-faq-accordion"
            />
          </section>
          <aside className={sheet.check} aria-label="Next steps">
            <p className={styles.nextStep}>{cta[2]}</p>
            <Link href={cta[0]} className={sheet.action}>{tools.find(tool => tool.href === cta[0])?.label ?? cta[1]}</Link>
            <div className={styles.toolLinks}>
              {tools.filter(tool => tool.href !== cta[0]).map(({href, label}) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </aside>
          <ArticleFunnelStack
            silo={a.silo}
            slot={a.silo === 'care-planning' ? 'home_safety' : 'blood_panel'}
            sourcePath={'/articles/' + a.slug}
          />
          <GuideSocialBridge slug={a.slug} title={a.h1} />
          <section className="article-section" id={id+'-sources'}>
            <h2>Sources</h2>
            <ol className={styles.refs}>{a.refs.map(([publisher,title,url,note],j)=>
              <li key={url} id={id+'-source-'+(j+1)}><strong>{publisher}</strong> · <a href={url} rel="noreferrer">{title}</a><div>{note}</div></li>)}</ol>
            <p className={sheet.disclaimer}><Link href="/medical-disclaimer">Medical disclaimer.</Link> This guide is for education only. A health professional who knows your history can help with diagnosis and treatment.</p>
          </section>
          {a.id === 'D01S10' && <p className={styles.returnToCare}>
            Is one person doing all the driving? <Link href="/care-planning#readiness-checklist">Use the family checklist to name a backup</Link> before the next appointment.
          </p>}
          <nav aria-label="Related guides" className={styles.more}>
            {strength && <Link href="/articles/strength-training-after-80">
              <small>Movement</small>How strength training can help after 80
            </Link>}
            {related.map(item => (
              <Link key={item.slug} href={'/articles/' + item.slug}>
                <small>{item.category}</small>{item.title}
              </Link>
            ))}
            <Link href={hub.path+'#practical-guides'}><small>Browse the collection</small>{hub.name}</Link>
          </nav>
        </div>
      </div>
    </div>
  </article>;
}

export default async function Page({ params }: Props) {
  const story = await getStory((await params).slug);
  return <main id="main" className={'inner-page article-editorial '+styles.issue}>
    <ArticleReadingProgress />
    <Article story={story} />
  </main>;
}
