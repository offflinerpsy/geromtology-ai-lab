import Link from './research-link';
import { activeSocialLinks } from '@/config/socials';

const navigation = [
  {
    title: 'Tools & Guides',
    links: [
      ['PhenoAge Calculator', '/calculators/phenoage-biological-age-calculator'],
      ['Health Check-Ins', '/tools/check-ins'],
      ['Compare Lab Tests', '/tests'],
      ['Healthy Aging', '/healthy-aging'],
      ['Care Planning', '/care-planning'],
      ['Ask AI', '/laboratory/ask'],
    ],
  },
  {
    title: 'Trust & Legal',
    links: [
      ['Medical Review Board', '/medical-review-board'],
      ['Editorial Policy', '/editorial-policy'],
      ['Affiliate Disclosure', '/affiliate-disclosure'],
      ['Medical Disclaimer', '/medical-disclaimer'],
      ['Privacy & Data', '/privacy'],
      ['Contact', '/contact'],
    ],
  },
];

const researchDirectoryLinks: [string, string][] = [
  ['Research overview', '/research'],
  ['Laboratory', '/laboratory'],
  ['Measurement methods', '/laboratory/biomarkers'],
  ['Evidence library', '/laboratory/evidence'],
  ['Study Planner', '/tools/study-planner'],
  ['AI evaluation', '/laboratory/ai-evaluation'],
  ['Open Institute of Age and Aging', '/institute'],
  ['Longevity medicine', '/research/longevity'],
  ['Geriatric medicine', '/research/geriatrics'],
  ['Clinical peptidology', '/research/clinical-peptidology'],
  ['Professional education', '/education'],
  ['Projects & initiatives', '/projects'],
  ['Our people', '/people'],
  ['About Atlas', '/about'],
  ['Product roadmap', '/roadmap'],
  ['Investors', '/investors'],
];

export default function Footer() {
  const socials = activeSocialLinks();
  return (
    <footer className="footer premium-footer global-footer">
      <div className="container">
        <div className="footer-composition">
          <div className="footer-signature">
            <Link className="footer-brand" href="/" aria-label="ProAge Atlas home">
              <span className="brand-symbol" aria-hidden="true">a</span>
              <span>ProAge <em>Atlas</em></span>
            </Link>
            <p>
              Evidence-based biological age tools, lab test comparisons, and healthy aging guides reviewed by academic gerontologists.
            </p>
            <a className="footer-email" href="mailto:hello@gerontology.app">
              hello@gerontology.app
            </a>
          </div>
          <div className="footer-primary-nav">
            {navigation.map((group) => (
              <nav key={group.title} aria-label={`Footer ${group.title}`}>
                <h2>{group.title}</h2>
                {group.links.map(([label, href]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </nav>
            ))}
            <nav aria-label="Footer Social Channels">
              <h2>Social Channels</h2>
              {socials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
        <details className="footer-directory">
          <summary>For Researchers &amp; Clinicians</summary>
          <nav aria-label="For Researchers and Clinicians directory">
            {researchDirectoryLinks.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </details>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ProAge Atlas</span>
          <span>Reviewed by academic gerontologists · Educational only, not medical advice</span>
          <div className="footer-bottom-links">
            <Link href="/medical-disclaimer">Medical Disclaimer</Link>
            <Link href="/privacy">Privacy &amp; data</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
