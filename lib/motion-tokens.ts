export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  duration: 0.48,
  bounce: 0.16,
};

export const SPRING_TAB = {
  type: "spring" as const,
  stiffness: 280,
  damping: 34,
  mass: 1.05,
};
