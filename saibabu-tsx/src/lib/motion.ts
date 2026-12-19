import type { Transition, Variants } from 'framer-motion';

/** Reference signature curve: expo-out, used on almost every transition. */
export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

export const tExpo = (duration = 1.1, delay = 0): Transition => ({ duration, delay, ease: EASE });

/** Reference stagger container (staggerChildren 0.14–0.18). */
export const stagger = (staggerChildren = 0.16, delayChildren = 0.15): Variants => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren, delayChildren } },
});

/** Reference fadeUp: opacity + y + blur(6–10px) → sharp, expo-out. */
export const fadeUp = (y = 26, blur = 8, duration = 1.1): Variants => ({
  hidden: { opacity: 0, y, filter: `blur(${blur}px)` },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration, ease: EASE } },
});

/** Reference eyebrow entrance: slide from x:-20. */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
};

export const viewportOnce = { once: true, margin: '-80px' } as const;
