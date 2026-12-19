import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { EASE, EASE_IN_OUT } from '../lib/motion';
import { profile } from '../data/profile';

const waitForImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

/**
 * Cinematic intro:
 *  1. Name rises char-by-char out of a mask (expo-out) while a 0→100 counter
 *     tracks real asset loading (fonts + hero portrait).
 *  2. Letters exit upward, then the navy curtain lifts (clip-path, in-out),
 *     handing off to the hero entrance.
 */
export function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const progress = useMotionValue(0);
  const display = useTransform(progress, (v) => String(Math.round(v)).padStart(3, '0'));
  const scaleX = useTransform(progress, [0, 100], [0, 1]);
  const called = useRef(false);

  useEffect(() => {
    let cancelled = false;
    // Never hold the intro hostage to a slow font CDN: cap the asset wait at 3.5s.
    const assets = Promise.race([
      Promise.all([document.fonts?.ready ?? Promise.resolve(), waitForImage('/images/hero-portrait.webp')]),
      new Promise((r) => setTimeout(r, 3500)),
    ]);
    const minTime = reduce ? 300 : 2100;

    const first = animate(progress, 86, { duration: minTime / 1000, ease: [0.33, 1, 0.68, 1] });
    Promise.all([assets, new Promise((r) => setTimeout(r, minTime))]).then(() => {
      if (cancelled) return;
      first.stop();
      animate(progress, 100, {
        duration: reduce ? 0.1 : 0.55,
        ease: EASE,
        onComplete: () => {
          if (cancelled) return;
          setPhase('out');
        },
      });
    });
    return () => {
      cancelled = true;
      first.stop();
    };
  }, [progress, reduce]);

  useEffect(() => {
    if (phase !== 'out' || called.current) return;
    called.current = true;
    const t = setTimeout(onReveal, reduce ? 0 : 650);
    return () => clearTimeout(t);
  }, [phase, onReveal, reduce]);

  const chars = [...profile.name];

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading RP Saibabu portfolio"
      className="fixed inset-0 z-[150] flex flex-col bg-navy-950 text-ink"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={phase === 'out' ? { clipPath: 'inset(0% 0% 100% 0%)' } : undefined}
      transition={{ duration: reduce ? 0.3 : 1.15, ease: EASE_IN_OUT, delay: reduce ? 0 : 0.6 }}
      onAnimationComplete={() => phase === 'out' && onDone()}
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/10 blur-[160px]" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-6">
        <motion.span
          className="mb-5 text-[10px] font-medium uppercase tracking-[0.5em] text-ice sm:text-[11px]"
          initial={{ opacity: 0, y: 10 }}
          animate={phase === 'out' ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: phase === 'out' ? 0 : 0.2 }}
        >
          Portfolio · 25+ Years
        </motion.span>

        <h2 className="font-display text-[19vw] uppercase leading-[0.85] tracking-tight sm:text-[15vw] lg:text-[11rem]" aria-hidden="true">
          {chars.map((ch, i) => (
            <span key={i} className="split-mask">
              <motion.span
                className="text-grad-silver inline-block"
                initial={{ y: '110%' }}
                animate={{ y: phase === 'out' ? '-110%' : '0%' }}
                transition={{
                  duration: phase === 'out' ? 0.7 : 1.2,
                  ease: phase === 'out' ? EASE_IN_OUT : EASE,
                  delay: phase === 'out' ? i * 0.025 : 0.25 + i * 0.055,
                }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          className="mt-5 text-center text-[10px] font-normal uppercase tracking-[0.28em] text-muted sm:text-xs"
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={phase === 'out' ? { opacity: 0 } : { opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: EASE, delay: phase === 'out' ? 0 : 0.9 }}
        >
          {profile.roles.join('  •  ')}
        </motion.p>
      </div>

      <div className="relative flex items-end justify-between px-6 pb-8 sm:px-12 lg:px-16">
        <motion.span className="font-display text-5xl leading-none text-ice-soft tabular-nums sm:text-6xl">{display}</motion.span>
        <span className="text-right text-[10px] uppercase tracking-[0.3em] text-dim">
          Empowering People
          <br />
          Driving Excellence
        </span>
      </div>
      <motion.div className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-ice via-ice-soft to-royal" style={{ scaleX }} />
    </motion.div>
  );
}
