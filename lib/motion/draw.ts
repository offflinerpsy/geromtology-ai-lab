import { POWER2_OUT } from './tween.ts';

export const DRAW_SECONDS = 2;
export const DRAW_STAGGER_SECONDS = .12;
export const DRAW_HOLD_SECONDS = 1.5;
export const DRAW_REPEAT_DELAY_SECONDS = 1.5;

export function drawingCycleDuration(pathCount: number) {
  return DRAW_SECONDS + Math.max(0, pathCount - 1) * DRAW_STAGGER_SECONDS + DRAW_HOLD_SECONDS + DRAW_REPEAT_DELAY_SECONDS;
}

export function pathDrawKeyframes(length: number, index: number, pathCount: number): Keyframe[] {
  const cycle = drawingCycleDuration(pathCount);
  const start = index * DRAW_STAGGER_SECONDS / cycle;
  const end = (index * DRAW_STAGGER_SECONDS + DRAW_SECONDS) / cycle;
  const dasharray = `${length}`;
  return [
    { strokeDasharray: dasharray, strokeDashoffset: length, offset: 0, easing: 'linear' },
    { strokeDasharray: dasharray, strokeDashoffset: length, offset: start, easing: POWER2_OUT },
    { strokeDasharray: dasharray, strokeDashoffset: 0, offset: end, easing: 'linear' },
    { strokeDasharray: dasharray, strokeDashoffset: 0, offset: 1, easing: 'linear' },
  ];
}

export function createPathDrawAnimations(paths: SVGPathElement[]) {
  const animations = paths.map((path, index) => {
    const animation = path.animate(pathDrawKeyframes(path.getTotalLength(), index, paths.length), {
      duration: drawingCycleDuration(paths.length) * 1000,
      iterations: Infinity,
      fill: 'both',
    });
    animation.pause();
    return animation;
  });
  return {
    play: () => animations.forEach(animation => animation.play()),
    pause: () => animations.forEach(animation => animation.pause()),
    cancel: () => animations.forEach(animation => animation.cancel()),
  };
}
