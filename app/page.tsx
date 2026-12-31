import { BeButton } from "@/components/motion/BeButton";
import ResearchFlow from "@/components/science/research-flow";
import HomeEvidenceAccordion from "@/components/site/HomeEvidenceAccordion";
import HomeHeroAnimated from "@/components/site/home-hero-animated";
import InquiryCellularArt from "@/components/site/inquiry-cellular-art";
import Link from "@/components/site/research-link";
import StartPaths from "@/components/site/start-paths";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Gerontology.app | Biological Age Calculator, Lab Tests & Healthy Aging",
  "Calculate your biological age from routine US bloodwork, compare longevity lab tests, and plan for healthy aging with tools reviewed by gerontology professors.",
  "/",
);

export default function Home() {
  return (
    <main id="main">
      <HomeHeroAnimated />
      <section className="home-start section-light" id="platform">
        <div className="container">
          <div className="home-start-heading">
            <h2>
              Two clear tracks for
              <br />
              <em>healthy aging.</em>
            </h2>
            <p>
              Start with routine US bloodwork and evidence-backed longevity
              guides, or plan ahead for independent living and family care.
            </p>
          </div>
          <StartPaths />
        </div>
      </section>
      <section className="research section-light research-living" id="guides">
        <div className="container">
          <div className="section-heading">
            <h2>
              Clear evidence.
              <br />
              <span className="muted">Zero guesswork.</span>
            </h2>
          </div>
          <div className="research-layout">
            <InquiryCellularArt />
            <div className="research-list">
              <HomeEvidenceAccordion />
            </div>
          </div>
        </div>
      </section>
      <section className="home-project" id="ai-lab">
        <div className="container">
          <div className="home-project-heading">
            <h2>
              Evidence Copilot
              <br />
              <em>for plain answers.</em>
            </h2>
            <div className="home-project-cta-col">
              <p>
                Ask a question → get PubMed-indexed answers with attached
                sources. Evidence Copilot checks scope, compares published
                abstracts, and links directly to the studies behind each claim.
              </p>
              <BeButton
                href="/laboratory/ask"
                variant="hero-primary"
                size="lg"
                arrow
                className="home-project-cta"
              >
                Try Evidence Copilot
              </BeButton>
            </div>
          </div>
          <ResearchFlow />
          <div className="home-project-bottom">
            <p>
              See how we use research to answer an everyday question.{" "}
              <Link href="/articles/grip-strength-test" style={{ textDecoration: "underline", textUnderlineOffset: "0.2em" }}>
                Is opening a jar a grip strength test?
              </Link>
            </p>
            <div className="home-project-links">
              <Link className="text-link" href="/healthy-aging">
                Explore healthy aging guides
              </Link>
              <Link className="text-link" href="/medical-review-board">
                Medical Review Board
              </Link>
              <Link className="text-link" href="/editorial-policy">
                Editorial Policy
              </Link>
              <Link className="text-link" href="/research">
                For Researchers &amp; Clinicians
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
