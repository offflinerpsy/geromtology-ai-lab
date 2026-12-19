"use client";

import Link from './research-link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {NavigationMenu} from 'radix-ui';
import {Menu} from 'lucide-react';
import {Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger} from '@/components/ui/sheet';

const groups = [
  {
    label: 'Biological Age',
    href: '/calculators/phenoage-biological-age-calculator',
    title: 'Measure where you stand.',
    description: 'Estimate biological age from routine US bloodwork or run a private functional check-in.',
    action: 'Open PhenoAge Calculator',
    links: [
      ['PhenoAge Calculator', '/calculators/phenoage-biological-age-calculator', 'Calculate biological age from 9 routine US blood markers.'],
      ['Health Check-Ins', '/tools/check-ins', 'Private self-checks for sleep, mood, strength, and focus.'],
      ['Aging in Place Check-In', '/check-ins/aging-in-place', '2-minute readiness review for independent living at home.'],
      ['PhenoAge Guide', '/articles/phenoage-biological-age', 'How the 9-marker clinical model works and what it misses.'],
    ],
  },
  {
    label: 'Lab Tests',
    href: '/tests',
    title: 'Know what you are ordering.',
    description: 'Compare routine blood panels and epigenetic tests in the US before you spend.',
    action: 'Compare all lab tests',
    links: [
      ['Compare Longevity Tests', '/tests', 'Blood panels vs. epigenetic DNA methylation tests in the US.'],
      ['PhenoAge Blood Panel', '/tests/phenoage-blood-test-panel', 'Which 9 routine tests to request at Quest or Labcorp.'],
      ['Measurement Methods', '/laboratory/biomarkers', 'Why biological age, pace of aging, and function differ.'],
    ],
  },
  {
    label: 'Healthy Aging',
    href: '/healthy-aging',
    title: 'Evidence over hype.',
    description: 'Human-trial guides on muscle, biomarkers, and everyday longevity reviewed by professors.',
    action: 'Visit Healthy Aging Hub',
    links: [
      ['Healthy Aging Hub', '/healthy-aging', 'Evidence-backed guides on strength, biomarkers, and habits.'],
      ['Creatine After 60', '/articles/creatine-after-60', 'What 22 randomized trials show for lean muscle and strength.'],
      ['Strength After 80', '/articles/strength-training-after-80', 'Progressive training evidence in adults aged 75 to 90+.'],
      ['Ask AI Research Guide', '/laboratory/ask', 'Search PubMed-indexed abstracts with attached citations.'],
    ],
  },
  {
    label: 'Care Planning',
    href: '/care-planning',
    title: 'Plan ahead with clarity.',
    description: 'Practical US guidance on home safety, Aging in Place, and senior living communities.',
    action: 'Visit Care Planning Hub',
    links: [
      ['Care Planning Hub', '/care-planning', 'Aging in Place, Life Plan Communities (CCRC), and home care.'],
      ['Aging in Place Readiness', '/check-ins/aging-in-place', '2-minute private home safety and mobility reflection.'],
      ['Medical Review Board', '/medical-review-board', 'Meet the gerontology professors who review our guides.'],
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState('');
  const current = (href: string) =>
    href === '/calculators/phenoage-biological-age-calculator'
      ? pathname === href || pathname.startsWith('/calculators/phenoage-biological-age-calculator/') || pathname === '/tools/phenoage'
      : pathname === href || pathname.startsWith(href + '/');

  const groupItem = (group: (typeof groups)[number]) => (
    <NavigationMenu.Item value={group.href} key={group.href}>
      <NavigationMenu.Trigger
        className="atlas-nav-text"
        data-current={current(group.href) || group.links.some(([, href]) => current(href))}
      >
        <span>{group.label}</span>
        <i className="nav-disclosure" aria-hidden="true" />
      </NavigationMenu.Trigger>
      <NavigationMenu.Content className="atlas-mega-content">
        <div className="atlas-mega-intro">
          <p>{group.title}</p>
          <span>{group.description}</span>
          <NavigationMenu.Link asChild>
            <Link href={group.href} className="mega-all">
              {group.action}
            </Link>
          </NavigationMenu.Link>
        </div>
        <div className="atlas-mega-links">
          {group.links.map(([label, href, description]) => (
            <NavigationMenu.Link key={href} asChild active={current(href)}>
              <Link href={href}>
                <strong>{label}</strong>
                <span>{description}</span>
              </Link>
            </NavigationMenu.Link>
          ))}
        </div>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );

  return (
    <header className={`site-header shared-header ${pathname === '/' ? 'header-home' : ''}`} data-menu-open={Boolean(menu)}>
      <Link className="wordmark" href="/" aria-label="ProAge Atlas home">
        <span className="brand-symbol" aria-hidden="true">a</span>
        <span>
          ProAge <em>Atlas</em>
          <small>Healthy aging &amp; longevity</small>
        </span>
      </Link>
      <NavigationMenu.Root
        className="atlas-navigation"
        aria-label="Main navigation"
        value={menu}
        onValueChange={setMenu}
        delayDuration={160}
        skipDelayDuration={250}
      >
        <NavigationMenu.List className="atlas-nav-list">
          {groups.map((group) => groupItem(group))}
        </NavigationMenu.List>
        <div className="atlas-mega-position">
          <NavigationMenu.Viewport className="atlas-mega-viewport" />
        </div>
      </NavigationMenu.Root>
      <Link
        className="header-contact header-laboratory"
        href="/calculators/phenoage-biological-age-calculator"
        aria-current={current('/calculators/phenoage-biological-age-calculator') ? 'page' : undefined}
      >
        Check Your Bio Age
      </Link>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="mobile-menu-trigger" aria-label="Open navigation">
          <span>Menu</span>
          <Menu size={20} />
        </SheetTrigger>
        <SheetContent className="mobile-sheet" side="right">
          <SheetTitle className="mobile-sheet-title">ProAge Atlas</SheetTitle>
          <SheetDescription className="sr-only">
            Biological age calculator, lab test comparisons, healthy aging guides, and care planning.
          </SheetDescription>
          <nav className="mobile-atlas-navigation" aria-label="Mobile navigation">
            <Link
              className="mobile-main-action"
              href="/calculators/phenoage-biological-age-calculator"
              onClick={() => setOpen(false)}
            >
              Check Your Bio Age
            </Link>
            {groups.map((group) => (
              <details className="mobile-nav-group" key={group.href}>
                <summary>
                  {group.label}
                  <span aria-hidden="true">+</span>
                </summary>
                <Link href={group.href} onClick={() => setOpen(false)}>
                  {group.action}
                </Link>
                {group.links.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={current(href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                ))}
              </details>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <noscript>
        <nav className="header-nojs" aria-label="Navigation without JavaScript">
          <Link href="/calculators/phenoage-biological-age-calculator">Biological Age</Link>
          <Link href="/tests">Lab Tests</Link>
          <Link href="/healthy-aging">Healthy Aging</Link>
          <Link href="/care-planning">Care Planning</Link>
          <Link href="/calculators/phenoage-biological-age-calculator">Check Your Bio Age</Link>
        </nav>
      </noscript>
    </header>
  );
}
