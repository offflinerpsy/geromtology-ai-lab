import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createNumericTween, cubicBezier, linear, power2Out, power3Out } from '../lib/motion/tween.ts';
import { createPathMorph } from '../lib/motion/path-morph.ts';
import { drawingCycleDuration, pathDrawKeyframes } from '../lib/motion/draw.ts';

const close = (actual, expected, tolerance = 1e-6) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected}`);

function scheduler() {
  let time = 0, next = 0;
  const callbacks = new Map();
  return {
    now: () => time,
    requestFrame: callback => { callbacks.set(++next, callback); return next; },
    cancelFrame: frame => callbacks.delete(frame),
    advance(milliseconds) {
      time += milliseconds;
      const pending = [...callbacks.values()];
      callbacks.clear();
      pending.forEach(callback => callback(time));
    },
    get size() { return callbacks.size; },
  };
}

test('CSS-equivalent easing has fixed endpoints and known midpoint values', () => {
  for (const ease of [linear, power2Out, power3Out, cubicBezier(.4, 0, .2, 1)]) {
    assert.equal(ease(0), 0);
    assert.equal(ease(1), 1);
  }
  close(power2Out(.5), .914569);
  close(power3Out(.5), .875094);
  assert.ok(power2Out(.25) > .25);
  assert.ok(power3Out(.75) > power3Out(.5));
});

test('numeric tweens preserve duration and elapsed progress across pause and resume', () => {
  const clock = scheduler(), values = [];
  const tween = createNumericTween({ from: 2, to: 6, duration: 1, paused: true, onUpdate: value => values.push(value), ...clock });
  tween.resume();
  clock.advance(0);
  clock.advance(500);
  tween.pause();
  clock.advance(500);
  tween.resume();
  clock.advance(0);
  clock.advance(500);
  assert.deepEqual(values, [2, 4, 4, 6]);
  assert.equal(clock.size, 0);
  tween.kill();
});

test('an infinite numeric loop wraps at its exact duration and can be killed', () => {
  const clock = scheduler(), values = [];
  const tween = createNumericTween({ from: 0, to: Math.PI * 2, duration: 24, repeat: -1, paused: true, onUpdate: value => values.push(value), ...clock });
  tween.resume();
  clock.advance(0);
  clock.advance(12000);
  clock.advance(12000);
  close(values[0], 0);
  close(values[1], Math.PI);
  close(values[2], 0);
  assert.equal(clock.size, 1);
  tween.kill();
  assert.equal(clock.size, 0);
  clock.advance(24000);
  assert.equal(values.length, 3);
});

test('matching path commands interpolate only their numeric coordinates', () => {
  const morph = createPathMorph('M0,0 L10,0 L10,10 Z', 'M10,10 L20,20 L30,10 Z');
  assert.equal(morph(.5), 'M 5 5 L 15 10 L 20 10 Z');
  assert.equal(morph(1), 'M 10 10 L 20 20 L 30 10 Z');
});

test('incompatible path command structures use a real morphing fallback', () => {
  const target = 'M0 0L20 0L20 20L0 20Z';
  const morph = createPathMorph('M0 0L20 0L20 20Z', target);
  assert.equal(typeof morph(.5), 'string');
  assert.equal(morph(1), target);
});

test('workflow drawing retains stagger, two-second draws, hold and repeat delay', () => {
  assert.equal(drawingCycleDuration(1), 5);
  close(drawingCycleDuration(4), 5.36);
  const frames = pathDrawKeyframes(120, 2, 4);
  close(frames[1].offset, .24 / 5.36);
  close(frames[2].offset, 2.24 / 5.36);
  assert.equal(frames[0].strokeDashoffset, 120);
  assert.equal(frames[2].strokeDashoffset, 0);
  assert.equal(frames[3].offset, 1);
});
