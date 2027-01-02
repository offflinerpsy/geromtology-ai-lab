import { ArrowUpRight } from "lucide-react";
import { activeSocialLinks, type SocialKey } from "@/config/socials";
import Link from "./research-link";

const startHereLinks: [string, string][] = [
  ["PhenoAge Calculator", "/calculators/phenoage-biological-age-calculator"],
  ["Compare Lab Tests", "/tests"],
  ["Healthy Aging Guides", "/healthy-aging"],
  ["Care Planning", "/care-planning"],
];

const trustInfoLinks: [string, string][] = [
  ["Medical Review Board", "/medical-review-board"],
  ["Editorial Policy", "/editorial-policy"],
  ["Affiliate Disclosure", "/affiliate-disclosure"],
  ["Contact", "/contact"],
];

const researchDirectoryLinks: [string, string][] = [
  ["Research overview", "/research"],
  ["Laboratory", "/laboratory"],
  ["Measurement methods", "/laboratory/biomarkers"],
  ["Evidence library", "/laboratory/evidence"],
  ["Study Planner", "/tools/study-planner"],
  ["AI evaluation", "/laboratory/ai-evaluation"],
  ["Open Institute of Age and Aging", "/institute"],
  ["Longevity medicine", "/research/longevity"],
  ["Geriatric medicine", "/research/geriatrics"],
  ["Clinical peptidology", "/research/clinical-peptidology"],
  ["Professional education", "/education"],
  ["Projects & initiatives", "/projects"],
  ["Our people", "/people"],
  ["About Atlas", "/about"],
  ["Product roadmap", "/roadmap"],
  ["Investors", "/investors"],
];

function SocialBrandLogo({ socialKey }: { socialKey: SocialKey }) {
  if (socialKey === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (socialKey === "youtube") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
      </svg>
    );
  }
  if (socialKey === "facebook") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4Z" />
      </svg>
    );
  }
  return <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />;
}

const trustEmblems = [
  {
    id: "pubmed",
    title: "PubMed / Europe PMC",
    subtitle: "Primary peer-reviewed citations",
    icon: (
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 7.5c3-1.2 6.2-1.2 9 .5 2.8-1.7 6-1.7 9-.5V21c-3-1.1-6.2-1.1-9 .5-2.8-1.6-6-1.6-9-.5V7.5Z" />
        <path d="M14 8v13.5" />
      </svg>
    ),
  },
  {
    id: "us-units",
    title: "US Clinical Units",
    subtitle: "Quest & Labcorp mg/dL ready",
    icon: (
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 4.5h7" />
        <path d="M12 4.5v6.2L6.8 20a2.2 2.2 0 0 0 1.9 3.3h10.6a2.2 2.2 0 0 0 1.9-3.3L16 10.7V4.5" />
        <path d="M8.8 17.5h10.4" />
      </svg>
    ),
  },
  {
    id: "privacy",
    title: "In-Browser Privacy",
    subtitle: "Zero remote bloodwork storage",
    icon: (
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4.2 6.5 7.3v6c0 5 3.2 8.9 7.5 10.5 4.3-1.6 7.5-5.5 7.5-10.5v-6L14 4.2Z" />
        <path d="m10.7 14.2 2.2 2.2 4.4-4.5" />
      </svg>
    ),
  },
  {
    id: "methods",
    title: "Levine (2018) & NHANES",
    subtitle: "Open published methods",
    icon: (
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="9.2" />
        <path d="M8.2 14h2.8l2-4.2 2.6 8.4 1.8-4.2h2.4" />
      </svg>
    ),
  },
  {
    id: "ymyl",
    title: "YMYL & FTC Standards",
    subtitle: "Independent, educational only",
    icon: (
      <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3.8 16.4 6l3.3-.2 1.2 3.1 2.9 1.6-.6 3.2 1.5 2.9-2.2 2.4-.2 3.3-3.2.8-2 2.6-3.1-1-3.1 1-2-2.6-3.2-.8-.2-3.3-2.2-2.4 1.5-2.9-.6-3.2 2.9-1.6L8.3 5.8 11.6 6 14 3.8Z" />
        <path d="m10.8 14.1 2.1 2.1 4.4-4.4" />
      </svg>
    ),
  },
];

export default function Footer() {
  const socials = activeSocialLinks();

  return (
    <footer className="footer premium-footer global-footer footer-slim">
      <div className="container">
        <div className="footer-slim-grid">
          <div className="footer-signature footer-slim-brand">
            <Link className="footer-brand" href="/" aria-label="ProAge Atlas home">
              <span className="brand-symbol" aria-hidden="true">a</span>
              <span>
                ProAge <em>Atlas</em>
              </span>
            </Link>
            <p className="footer-slim-desc">
              Evidence-based biological age tools, US lab comparisons, and
              healthy aging guides.
            </p>
            <div className="footer-social-logos" aria-label="Social channels">
              {socials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`footer-social-logo footer-social-${social.key}`}
                  aria-label={`${social.label} (${social.handle})`}
                  title={`${social.label} · ${social.handle}`}
                >
                  <SocialBrandLogo socialKey={social.key} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-slim-col" aria-label="Footer Start Here">
            <h2>Start Here</h2>
            {startHereLinks.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <nav className="footer-slim-col" aria-label="Footer Trust and Info">
            <h2>Trust &amp; Info</h2>
            {trustInfoLinks.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-trust-strip" aria-label="Clinical and editorial standards">
          {trustEmblems.map((emblem) => (
            <div key={emblem.id} className="footer-trust-badge">
              <span className="footer-trust-icon">{emblem.icon}</span>
              <span className="footer-trust-copy">
                <strong>{emblem.title}</strong>
                <span>{emblem.subtitle}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="footer-directory-badges" aria-label="Featured directories">
          <a
            href="https://twelve.tools"
            target="_blank"
            rel="noopener"
            className="footer-dir-badge-link"
          >
            <img
              src="https://twelve.tools/badge0-dark.svg"
              alt="Featured on Twelve Tools"
              width={160}
              height={43}
              loading="lazy"
            />
          </a>
        </div>

        <div className="footer-bottom footer-slim-bottom">
          <span className="footer-slim-legal">
            © {new Date().getFullYear()} ProAge Atlas · Educational only, not
            medical advice
          </span>

          <div className="footer-bottom-links">
            <Link href="/medical-disclaimer">Medical Disclaimer</Link>
            <Link href="/privacy">Privacy</Link>
          </div>

          <details className="footer-directory-inline">
            <summary>For Researchers &amp; Clinicians</summary>
            <nav aria-label="For Researchers and Clinicians directory">
              {researchDirectoryLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </footer>
  );
}
