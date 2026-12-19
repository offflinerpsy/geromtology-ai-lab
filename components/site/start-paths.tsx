import {DocumentLink as Link} from './research-link';
const paths=[
  {href:'/calculators/phenoage-biological-age-calculator',title:'Calculate biological age',description:'Enter 9 routine US blood markers from Quest or Labcorp to estimate clinical PhenoAge.',action:'Open PhenoAge Calculator'},
  {href:'/tests',title:'Compare longevity lab tests',description:'See how routine blood panels compare with DNA methylation clocks and US longevity subscriptions.',action:'Compare lab tests'},
  {href:'/care-planning',title:'Plan proactive care',description:'Practical US guides for Aging in Place, Life Plan Communities (CCRC), and home-safety readiness.',action:'Explore care planning'},
];
export default function StartPaths({headingLevel=3}:{headingLevel?:2|3}){const Heading=headingLevel===2?'h2':'h3';return <div className="start-paths">{paths.map(p=><Link key={p.href} href={p.href} className="start-path"><Heading>{p.title}</Heading><p>{p.description}</p><span>{p.action}</span></Link>)}</div>}
