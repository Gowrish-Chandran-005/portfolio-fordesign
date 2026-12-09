import type { Transition, Variants } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.45,
  base: 0.62,
  slow: 0.72,
  page: 0.28,
} as const;

export const STAGGER_TIMING = {
  tight: 0.075,
  base: 0.095,
  relaxed: 0.11,
  maxDelay: 0.36,
} as const;

export const VIEWPORT_DEFAULT = {
  once: true,
  amount: 0.16,
} as const;

export const VIEWPORT_CARD = {
  once: true,
  amount: 0.15,
} as const;

export const VIEWPORT_ARTWORK = {
  once: true,
  amount: 0.14,
} as const;

export type RevealVariant =
  | 'default'
  | 'heading'
  | 'paragraph'
  | 'card'
  | 'artwork'
  | 'illustration'
  | 'fadeIn'
  | 'slideUp';

export const REVEAL_VARIANTS: Record<RevealVariant, Variants> = {
  default: {
    hidden: { opacity: 0, y: 26, scale: 0.975 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  heading: {
    hidden: { opacity: 0, y: 28, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  paragraph: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  card: {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  artwork: {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1 },
  },
  illustration: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideUp: {
    hidden: { opacity: 0, y: 28, scale: 0.975 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
};

export function createRevealTransition(
  duration: number = MOTION_DURATION.base,
  delay: number = 0
): Transition {
  return {
    duration,
    delay: Math.min(delay, STAGGER_TIMING.maxDelay),
    ease: EDITORIAL_EASE,
  };
}

export function getRowStaggerDelay(index: number, columns = 3, step = STAGGER_TIMING.base): number {
  return Math.min((index % columns) * step, STAGGER_TIMING.maxDelay);
}
