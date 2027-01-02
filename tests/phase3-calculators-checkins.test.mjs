import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('Global Toaster is mounted in RootLayout with light warm-mineral defaults', () => {
  const layout = read('app/layout.tsx');
  assert.ok(layout.includes('<Toaster'), 'RootLayout must mount <Toaster />');
  const sonner = read('components/ui/sonner.tsx');
  assert.ok(sonner.includes('theme = "light"'), 'Toaster must default to light theme without ThemeProvider');
});

test('BeRangeSlider uses SPRING_GLIDE and SSR-safe useHydratedReducedMotion', () => {
  const src = read('components/motion/BeRangeSlider.tsx');
  assert.ok(src.includes('SPRING_GLIDE'));
  assert.ok(src.includes('useHydratedReducedMotion'));
  assert.ok(src.includes('Slider.Root'));
});

test('Measurement calculators integrate BeRangeSlider, BeAnimatedNumber, BeSwitch, BeTabs, and stay browser-only', () => {
  const src = read('app/calculators/Inputs.tsx');
  for (const sym of ['BeRangeSlider', 'BeAnimatedNumber', 'BeSwitch', 'BeTabs', 'BeButton']) {
    assert.ok(src.includes(sym), `Inputs.tsx missing ${sym}`);
  }
  assert.ok(!/\bfetch\s*\(/.test(src), 'Calculators must remain strictly browser-only (no fetch)');
});

test('Health check-ins and Aging in Place use Adaptive Stepper, stay browser-only, and preserve PHQ-9 988 support', () => {
  const hc = read('components/atlas/health-checkins.tsx');
  for (const sym of ['AnimatePresence', 'useHydratedReducedMotion', 'BeAnimatedNumber', 'BeTabs', 'BeButton', 'SPRING_LAYOUT']) {
    assert.ok(hc.includes(sym), `health-checkins.tsx missing ${sym}`);
  }
  assert.ok(hc.includes('tel:988'), 'PHQ-9 item 9 SupportNote (988) must be preserved');
  assert.ok(!/\bfetch\s*\(/.test(hc), 'Health check-ins must never call fetch()');

  const aip = read('components/funnel/AgingInPlaceCheckIn.tsx');
  for (const sym of ['AnimatePresence', 'useHydratedReducedMotion', 'BeButton', 'SPRING_LAYOUT']) {
    assert.ok(aip.includes(sym), `AgingInPlaceCheckIn.tsx missing ${sym}`);
  }
  assert.ok(!/\bfetch\s*\(/.test(aip), 'Aging in Place check-in must never call fetch()');
});
