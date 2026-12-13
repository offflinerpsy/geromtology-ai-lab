import { POWER3_OUT } from './tween.ts';

export function bindMotionPreference(setup: () => () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let cleanup = () => {};
  const sync = () => {
    cleanup();
    cleanup = media.matches ? setup() : () => {};
  };
  media.addEventListener('change', sync);
  sync();
  return () => { media.removeEventListener('change', sync); cleanup(); };
}

export function revealOnScroll(elements: Iterable<Element>) {
  const animations = new Map<Element, Animation>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animations.get(entry.target)?.play();
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
  for (const element of elements) {
    const animation = element.animate([
      { transform: 'translateY(24px)', opacity: 0, visibility: 'hidden' },
      { transform: 'translateY(0)', opacity: 1, visibility: 'visible' },
    ], { duration: 1050, easing: POWER3_OUT, fill: 'both' });
    animation.pause();
    animations.set(element, animation);
    observer.observe(element);
  }
  return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); };
}

export function staggeredIntro(elements: Iterable<Element>) {
  const animations = [...elements].map((element, index) => element.animate([
    { transform: 'translateY(20px)', opacity: 0 },
    { transform: 'translateY(0)', opacity: 1 },
  ], { duration: 1150, delay: index * 110, easing: POWER3_OUT, fill: 'both' }));
  return () => animations.forEach(animation => animation.cancel());
}
