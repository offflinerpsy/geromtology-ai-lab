import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('Evidence Copilot uses BeUI controls, multi-phase loader, citations, toast, and research-link', () => {
  const src = read('components/atlas/evidence-copilot.tsx');
  assert.match(src, /import Link from ["']@\/components\/site\/research-link["']/);
  assert.doesNotMatch(src, /from ["']next\/link["']/);
  assert.match(src, /BeTabs/);
  assert.match(src, /BeButton/);
  assert.match(src, /AnimatePresence/);
  assert.match(src, /useHydratedReducedMotion/);
  assert.match(src, /research-agent-phases/);
  assert.match(src, /research-citation-chip/);
  assert.match(src, /toast\.message\(/);
  assert.match(src, /\/api\/evidence/);
  assert.match(src, /Public access · No login required/);
});

test('3D Longevity Body Atlas uses recessed obsidian stage, BeTabs, BeRangeSlider, and vaul Drawer on mobile', () => {
  const src = read('components/atlas/LongevityBodyAtlas.tsx');
  const page = read('app/atlas/page.tsx');
  const css = read('app/styles/editorial.css');

  assert.match(src, /BeTabs/);
  assert.match(src, /BeRangeSlider/);
  assert.match(src, /BeButton/);
  assert.match(src, /DrawerContent/);
  assert.match(src, /useSyncExternalStore/);
  assert.match(src, /atlas-stage-shell/);
  assert.match(src, /atlas-mobile-drawer/);
  assert.match(src, /webglError/);
  assert.doesNotMatch(page, /className="eyebrow"/);
  assert.match(css, /--stage-obsidian/);
  assert.match(css, /\.be-slider-dark/);
});

test('research-chat.css has no transition: all and preserves reduced-motion rules', () => {
  const css = read('components/atlas/research-chat.css');
  assert.doesNotMatch(css, /transition\s*:\s*all/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
