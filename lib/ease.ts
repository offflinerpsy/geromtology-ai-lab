import { useSyncExternalStore } from "react";

// Canonical BeUI motion curves & springs (from DESIGN.md)
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;       // entrances / exits
export const EASE_IN = [0.55, 0, 1, 0.45] as const;        // gravity drops only
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;   // on-screen travel
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;    // sheets / drawers

export const SPRING_PRESS = { type: "spring", stiffness: 500, damping: 30, mass: 0.6 } as const;
export const SPRING_BOUNCE = { type: "spring", stiffness: 480, damping: 24, mass: 0.7 } as const;
export const SPRING_SWAP = { type: "spring", stiffness: 460, damping: 30, mass: 0.55 } as const;
export const SPRING_PANEL = { type: "spring", stiffness: 420, damping: 40, mass: 0.5 } as const;
export const SPRING_LAYOUT = { type: "spring", stiffness: 360, damping: 32, mass: 0.6 } as const;
export const SPRING_MOUSE = { stiffness: 200, damping: 15, mass: 0.3 } as const;
export const SPRING_GLIDE = { stiffness: 700, damping: 50, mass: 0.5 } as const; // critically damped sliders
export const SPRING_MORPH = { type: "spring", duration: 0.5, bounce: 0.22 } as const;
export const SPRING_TABS = { type: "spring", stiffness: 245, damping: 36, mass: 1.2 } as const; // zero overshoot

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot(): boolean {
  return false;
}

/**
 * SSR-safe reduced-motion hook. Returns `false` on the server and during the
 * initial hydration pass to prevent mismatches, then reflects the user's live
 * `(prefers-reduced-motion: reduce)` media query preference.
 */
export function useHydratedReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}
