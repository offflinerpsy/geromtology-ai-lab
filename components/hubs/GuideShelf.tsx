import { ArrowUpRight } from 'lucide-react';
import Link from '@/components/site/research-link';
import { hubs, publishedGuides, type Silo } from '@/lib/guide-calendar';
import styles from './GuideShelf.module.css';

export function RecentGuides({ silos }: { silos?: Silo[] }) {
  const guides = publishedGuides()
    .filter(guide => !silos || silos.includes(guide.silo))
    .sort((a, b) => b.publishAt.localeCompare(a.publishAt) ||
      (silos ? silos.indexOf(a.silo) - silos.indexOf(b.silo) : 0))
    .slice(0, 4);
  if (!guides.length) return null;
  return (
    <section aria-labelledby="recent-guides-heading" className={`${styles.shelf} ${styles.recentShelf}`}>
      <h2 id="recent-guides-heading">Recent practical guides</h2>
      <ul className={styles.recentGrid}>
        {guides.map(guide => (
          <li key={guide.slug}>
            <Link href={'/articles/' + guide.slug} className={styles.recentCard}>
              <div className={styles.recentCopy}>
                <small>{guide.category}</small>
                <span>{guide.title}</span>
              </div>
              <ArrowUpRight size={17} strokeWidth={1.9} className={styles.recentArrow} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function GuideShelf({ silo }: { silo: Silo }) {
  const articles = publishedGuides().filter(g => g.silo === silo)
    .sort((a, b) => b.publishAt.localeCompare(a.publishAt));
  if (!articles.length) return null;
  const latest = articles.slice(0, 3);
  const older = articles.slice(latest.length);
  const topics = [...new Set(older.map(item => item.category))].sort();
  return (
    <section id="practical-guides" aria-labelledby="guides-heading" className={styles.shelf}>
      <div className="container">
        <h2 id="guides-heading">{hubs[silo].heading}</h2>
        <div className={styles.latest}>
          {latest.map(guide => (
            <Link key={guide.slug} href={'/articles/' + guide.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.image} width={guide.width} height={guide.height} alt="" loading="lazy" />
              <div>
                <small>{guide.category}</small>
                <h3>{guide.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        {topics.map(topic => (
          <details key={topic} open={older.length <= 12}>
            <summary>More on {topic.toLowerCase()}</summary>
            <ul>
              {older.filter(item => item.category === topic).map(guide => (
                <li key={guide.slug}><Link href={'/articles/' + guide.slug}>{guide.title}</Link></li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
