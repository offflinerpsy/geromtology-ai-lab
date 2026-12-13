export const POWER2_OUT = 'cubic-bezier(0.165, 0.84, 0.44, 1)';
export const POWER3_OUT = 'cubic-bezier(0.215, 0.61, 0.355, 1)';

export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sample = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  const derivative = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * a + 6 * (1 - t) * t * (b - a) + 3 * t ** 2 * (1 - b);
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const error = sample(t, x1, x2) - x;
      if (Math.abs(error) < 1e-7) return sample(t, y1, y2);
      const slope = derivative(t, x1, x2);
      if (Math.abs(slope) < 1e-7) break;
      t -= error / slope;
    }
    let lower = 0, upper = 1;
    t = x;
    while (upper - lower > 1e-7) {
      if (sample(t, x1, x2) < x) lower = t;
      else upper = t;
      t = (lower + upper) / 2;
    }
    return sample(t, y1, y2);
  };
}

export const linear = (value: number) => value;
export const power2Out = cubicBezier(.165, .84, .44, 1);
export const power3Out = cubicBezier(.215, .61, .355, 1);

type NumericTweenOptions = {
  from: number;
  to: number;
  duration: number;
  ease?: (value: number) => number;
  paused?: boolean;
  repeat?: number;
  onUpdate: (value: number) => void;
  requestFrame?: (callback: (time: number) => void) => number;
  cancelFrame?: (frame: number) => void;
  now?: () => number;
};

/** A pausable numeric tween for state and SVG attributes that CSS cannot animate. */
export function createNumericTween(options: NumericTweenOptions) {
  const requestFrame = options.requestFrame ?? ((callback: (time: number) => void) => requestAnimationFrame(callback));
  const cancelFrame = options.cancelFrame ?? ((frame: number) => cancelAnimationFrame(frame));
  const now = options.now ?? (() => performance.now());
  const ease = options.ease ?? linear;
  const duration = options.duration * 1000;
  const repeat = options.repeat ?? 0;
  const total = repeat < 0 ? Infinity : duration * (repeat + 1);
  let elapsed = 0, last = 0, frame: number | null = null, running = false, killed = false;

  const render = (time: number) => {
    const local = time >= total ? duration : time % duration;
    const progress = duration === 0 ? 1 : local / duration;
    options.onUpdate(options.from + (options.to - options.from) * ease(progress));
  };
  const tick = (time: number) => {
    frame = null;
    if (!running || killed) return;
    elapsed = Math.min(total, elapsed + Math.max(0, time - last));
    last = time;
    render(elapsed);
    if (elapsed >= total) { running = false; return; }
    frame = requestFrame(tick);
  };
  const pause = () => {
    running = false;
    if (frame !== null) cancelFrame(frame);
    frame = null;
  };
  const resume = () => {
    if (running || killed || elapsed > total) return;
    if (elapsed === total) { if (total === 0) render(total); return; }
    running = true;
    last = now();
    frame = requestFrame(tick);
  };
  const kill = () => { pause(); killed = true; };
  if (!options.paused) resume();
  return { pause, resume, kill };
}
