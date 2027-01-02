import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const expectedLayers = [
  './styles/tokens.css',
  './styles/base.css',
  './styles/components.css',
  './styles/editorial.css',
];

const legacyRootCss = [
  'globals.css',
  'premium.css',
  'hero-animation.css',
  'atlas.css',
  'atlas-cinematic.css',
  'audit-refinement.css',
  'visual-system.css',
  'funnel-system.css',
  'beui-redesign.css',
  'beui-home-footer.css',
  'beui-tests-hub.css',
  'beui-hubs-funnel.css',
  'beui-articles.css',
  'beui-polish.css',
];

test('app/layout.tsx imports exactly the 4 consolidated CSS layers in order', () => {
  const layout = read('app/layout.tsx');
  const imports = [...layout.matchAll(/import\s+["']([^"']+\.css)["']/g)].map((m) => m[1]);
  assert.deepEqual(imports, expectedLayers);

  for (const legacy of legacyRootCss) {
    assert.ok(!layout.includes(legacy), `layout.tsx must not import legacy ${legacy}`);
    assert.ok(!fs.existsSync(path.join(root, 'app', legacy)), `legacy file app/${legacy} should be removed`);
  }
});

test('all 4 CSS layers exist, are non-empty, and contain no transition: all declarations', () => {
  for (const layer of expectedLayers) {
    const rel = path.join('app', layer);
    const raw = read(rel);
    assert.ok(raw.trim().length > 1000, `${rel} should be non-empty`);
    const stripped = raw.replace(/\/\*[\s\S]*?\*\//g, '');
    assert.ok(!/transition\s*:\s*all\b/i.test(stripped), `${rel} must not use transition: all`);
    assert.ok(!/\btransition-all\b/.test(stripped), `${rel} must not use transition-all`);
    if (layer !== './styles/tokens.css') {
      assert.ok(!/(^|[}\s]):root\s*\{/.test(stripped), `${rel} must not redefine :root (keep all tokens in tokens.css)`);
    }
  }
});

test('tokens.css defines canonical DESIGN.md semantic tokens and Tailwind v4 imports', () => {
  const tokens = read('app/styles/tokens.css');
  assert.ok(tokens.includes('@import "tailwindcss";'));
  assert.ok(tokens.includes('@import "../../vendor/shadcn-tailwind-4.13.0.css";'));
  for (const name of [
    '--surface-canvas',
    '--surface-paper',
    '--ink-primary',
    '--accent-teal',
    '--stage-obsidian',
    '--footer-obsidian',
    '--border-hairline',
  ]) {
    assert.ok(tokens.includes(`${name}:`), `tokens.css missing ${name}`);
  }
});

test('ThreeHubStage fallback SVGs contain zero atomic-orbit ellipse elements', () => {
  const source = read('components/visuals/ThreeHubStage.tsx');
  const fnStart = source.indexOf('function createFallbackSvg');
  const fnEnd = source.indexOf('function createOrbitPoints');
  assert.ok(fnStart > 0 && fnEnd > fnStart, 'Expected createFallbackSvg function bounds');
  const fallbackBody = source.slice(fnStart, fnEnd);
  assert.ok(!fallbackBody.includes('<ellipse'), 'Fallback SVGs must not use orbital <ellipse> elements');
});
