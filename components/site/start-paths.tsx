import { Activity, ArrowRight, FlaskConical, ShieldCheck } from "lucide-react";
import { BeScrollReveal } from "@/components/motion/BeScrollReveal";
import { DocumentLink as Link } from "./research-link";

const paths = [
  {
    href: "/calculators/phenoage-biological-age-calculator",
    kicker: "Free Tool · 2 min",
    title: "Calculate biological age",
    description:
      "Enter 9 routine Quest or Labcorp blood markers to estimate your clinical PhenoAge.",
    action: "Open PhenoAge Calculator",
    Icon: Activity,
  },
  {
    href: "/tests",
    kicker: "US Cost Guide",
    title: "Compare longevity lab tests",
    description:
      "See how routine blood panels stack up against DNA methylation clocks and subscriptions.",
    action: "Compare lab tests",
    Icon: FlaskConical,
  },
  {
    href: "/care-planning",
    kicker: "Private Family Guide",
    title: "Plan proactive care",
    description:
      "Practical US guides for Aging in Place, Life Plan Communities (CCRC), and home safety.",
    action: "Explore care planning",
    Icon: ShieldCheck,
  },
];

export default function StartPaths({
  headingLevel = 3,
}: {
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className="start-paths start-paths-beui">
      {paths.map(({ href, kicker, title, description, action, Icon }, idx) => (
        <BeScrollReveal key={href} delay={idx * 0.06} className="start-path-reveal">
          <Link href={href} className="start-path start-path-beui">
            <div className="start-path-top">
              <span className="start-path-badge" aria-hidden="true">
                <Icon size={20} strokeWidth={1.85} />
              </span>
              <span className="start-path-kicker">{kicker}</span>
            </div>
            <Heading>{title}</Heading>
            <p>{description}</p>
            <span className="start-path-action">
              <span>{action}</span>
              <ArrowRight
                className="start-path-arrow"
                size={16}
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </span>
          </Link>
        </BeScrollReveal>
      ))}
    </div>
  );
}
