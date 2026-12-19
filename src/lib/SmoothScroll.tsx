import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';

interface ScrollApi {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
  stop: () => void;
  start: () => void;
}

const ScrollContext = createContext<ScrollApi | null>(null);

/**
 * Global Lenis instance. The reference created Lenis inside its ScrollStack
 * (duration 1.2, exponential easing); here it is lifted to the app root so
 * every section, anchor link and scroll-linked animation shares it.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const stoppedRef = useRef(false);
  const [, force] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    if (stoppedRef.current) lenis.stop();
    force((n) => n + 1);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduce]);

  const scrollTo = useCallback<ScrollApi['scrollTo']>((target, opts = {}) => {
    const el = typeof target === 'string' ? (document.querySelector(target) as HTMLElement | null) : target;
    if (el === null) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, {
        offset: opts.offset ?? 0,
        immediate: opts.immediate,
        duration: 1.6,
        easing: (t: number) => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
      });
    } else {
      const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0);
      window.scrollTo({ top, behavior: opts.immediate || reduce ? 'auto' : 'smooth' });
    }
  }, [reduce]);

  const api = useMemo<ScrollApi>(
    () => ({
      scrollTo,
      stop: () => {
        stoppedRef.current = true;
        lenisRef.current?.stop();
        document.documentElement.style.overflow = 'hidden';
      },
      start: () => {
        stoppedRef.current = false;
        lenisRef.current?.start();
        document.documentElement.style.overflow = '';
      },
    }),
    [scrollTo],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}

export function useSmoothScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useSmoothScroll must be used within SmoothScroll');
  return ctx;
}
