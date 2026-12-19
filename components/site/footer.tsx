import { ArrowUpRight } from "lucide-react";
import { activeSocialLinks } from "@/config/socials";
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
            <div className="footer-social-pills" aria-label="Social channels">
              {socials.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={13} strokeWidth={1.85} aria-hidden="true" />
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
