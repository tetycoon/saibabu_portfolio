import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { profile } from '../../data/profile';
import { EASE } from '../../lib/motion';
import { useIntro } from '../../lib/intro';
import { Button } from '../ui/Button';
import { SplitText } from '../ui/SplitText';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useHeroProgress(): MotionValue<number> {
  const { scrollY } = useScroll();
  const vh = useRef(typeof window !== 'undefined' ? window.innerHeight : 800);
  useEffect(() => {
    const r = () => (vh.current = window.innerHeight);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  return useTransform(scrollY, (y) => clamp01(y / vh.current));
}

/** Rotating circular-text emblem — stands in for the reference's floating watermark. */
function Emblem({ show }: { show: boolean }) {
  const text = 'Years of Industry Experience • Corporate Trainer • ';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={show ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 1.2, ease: EASE, delay: 1.5 }}
      className="pointer-events-none relative flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="absolute h-36 w-36 rounded-full bg-navy-950/80 blur-xl" />
      <motion.div
        animate={{ y: [-3, 3, -3], scale: [1, 1.03, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative h-32 w-32 lg:h-36 lg:w-36"
      >
        <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
          <defs>
            <path id="emblem-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text fill="#9cc3ff" fontSize="12" fontFamily="Montserrat, sans-serif" fontWeight="500">
            <textPath href="#emblem-circle" textLength="486" lengthAdjust="spacing">{text.toUpperCase()}</textPath>
          </text>
        </motion.svg>
        <div className="absolute inset-[26%] flex flex-col items-center justify-center rounded-full border border-ice/30 bg-navy-900/60 shadow-[0_0_25px_rgba(156,195,255,0.25)] backdrop-blur-sm">
          <span className="font-display text-4xl leading-none text-grad-silver">25+</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const progress = useHeroProgress();

  // Scroll push-back: hero is pinned and recedes while the next section slides over it.
  const contentY = useTransform(progress, [0, 1], [0, -110]);
  const contentOpacity = useTransform(progress, [0, 0.55], [1, 0]);
  const portraitY = useTransform(progress, [0, 1], [0, 120]);
  const portraitScale = useTransform(progress, [0, 1], [1, 1.07]);
  const veil = useTransform(progress, [0, 1], [0, 0.75]);
  const bgTextX = useTransform(progress, [0, 1], ['0%', '-12%']);

  // Mouse parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const px = useTransform(sx, (v) => v * -14);
  const py = useTransform(sy, (v) => v * -10);
  const gx = useTransform(sx, (v) => v * 30);
  const gy = useTransform(sy, (v) => v * 20);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my, reduce]);

  const seq = (d: number) => ({ duration: 1.1, ease: EASE, delay: d });

  return (
    <section id="top" aria-label="Introduction" className="sticky top-0 z-0 h-svh min-h-[620px] w-full overflow-hidden bg-navy-950">
      {/* ===== Background ===== */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,#0f2558_0%,#071230_38%,#040a18_75%)]" />
      <motion.div
        aria-hidden="true"
        style={{ x: gx, y: gy }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[8%] top-[12%] h-[34rem] w-[34rem] rounded-full bg-royal/30 blur-[150px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.12, 0.25, 0.12] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-ice/20 blur-[160px]"
      />
      {/* editorial column lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        {[25, 50, 75].map((l, i) => (
          <motion.span
            key={l}
            className="absolute top-0 h-full w-px origin-top bg-gradient-to-b from-transparent via-ice/[0.07] to-transparent"
            style={{ left: `${l}%` }}
            initial={{ scaleY: 0 }}
            animate={ready ? { scaleY: 1 } : undefined}
            transition={{ duration: 1.8, ease: EASE, delay: 0.1 * i }}
          />
        ))}
      </div>
      {/* giant outline name */}
      <motion.div
        aria-hidden="true"
        style={{ x: bgTextX }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 2, ease: EASE, delay: 0.4 }}
        className="text-outline pointer-events-none absolute bottom-[6%] right-[-4%] hidden select-none font-display text-[22vw] leading-none lg:block"
      >
        SAIBABU
      </motion.div>

      {/* ===== Portrait layer ===== */}
      <motion.div style={{ y: portraitY, scale: portraitScale }} className="absolute inset-0 origin-bottom">
        <motion.div style={{ x: px, y: py }} className="absolute bottom-0 right-[-16%] h-[50svh] w-auto sm:right-[-6%] sm:h-[54svh] md:right-[-2%] lg:right-[4%] lg:h-[92svh] xl:right-[9%]">
          {/* halo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 2, ease: EASE, delay: 0.2 }}
            className="absolute left-1/2 top-[8%] h-[55%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(156,195,255,0.28)_0%,rgba(47,107,255,0.12)_45%,transparent_70%)] blur-2xl"
          />
          <motion.img
            src="/images/hero-portrait.webp"
            srcSet="/images/hero-portrait-sm.webp 520w, /images/hero-portrait.webp 931w"
            sizes="(max-width: 768px) 70vw, 40vw"
            alt="Portrait of RP Saibabu, corporate trainer and leadership coach, wearing a dark suit and headset microphone"
            width={931}
            height={1664}
            fetchPriority="high"
            className="relative h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12, filter: 'blur(12px) brightness(0.6)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, filter: 'blur(0px) brightness(1)' } : undefined}
            transition={{ duration: 1.8, ease: EASE, delay: 0.05 }}
          />
        </motion.div>
        {/* reference-style soft left blend + bottom fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[60%] bg-gradient-to-r from-navy-950 via-navy-950/80 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent lg:h-1/4" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[52%] bg-gradient-to-b from-navy-950 via-navy-950/85 to-transparent lg:hidden" />
      </motion.div>

      {/* ===== Content ===== */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 mx-auto flex h-full max-w-[90rem] flex-col px-6 pb-8 pt-24 sm:px-12 sm:pt-28 lg:justify-center lg:pb-16 lg:px-16">
        <div className="max-w-[40rem] xl:max-w-[44rem]">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={seq(0.2)}
            className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9.5px] font-normal uppercase tracking-[0.18em] text-muted sm:text-[11px] sm:tracking-[0.28em]"
          >
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-2">
                {i > 0 && <span className="text-ice/60">•</span>}
                {r}
              </span>
            ))}
          </motion.p>

          <h1 className="mb-4 font-display text-[4.6rem] uppercase leading-[0.82] tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)] sm:text-8xl md:text-[7.2rem] xl:text-[8.4rem]">
            <SplitText text={profile.name} by="char" play={ready} delay={0.3} stagger={0.045} duration={1.2} unitClassName="text-grad-silver" />
          </h1>

          <p className="mb-5 font-display text-[1.65rem] uppercase leading-[1] tracking-wide sm:text-4xl lg:text-[2.6rem]" aria-label={profile.headline.join(' ')}>
            {profile.headline.map((line, i) => (
              <SplitText key={line} text={line} play={ready} delay={0.75 + i * 0.16} className="block" unitClassName={i === 1 ? 'text-grad-ice' : 'text-grad-silver'} />
            ))}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
            transition={seq(1.2)}
            className="mb-7 max-w-md text-xs font-light leading-[1.85] tracking-wide text-muted sm:text-[13.5px] [@media(max-height:760px)]:max-lg:hidden"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
            transition={seq(1.35)}
            className="flex items-center gap-3 max-lg:absolute max-lg:inset-x-6 max-lg:bottom-8 max-sm:flex-col max-sm:items-stretch sm:gap-5 sm:max-lg:inset-x-12"
          >
            <Button href="#journey">Explore My Journey</Button>
            <Button href="#contact" variant="ghost" icon="→">
              Let&apos;s Connect
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* emblem + scroll cue */}
      <motion.div style={{ opacity: contentOpacity }} className="absolute bottom-10 right-6 z-10 hidden lg:block lg:bottom-12 lg:right-12">
        <Emblem show={ready} />
      </motion.div>
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-6 z-10 hidden items-center gap-3 sm:left-12 lg:flex lg:left-16"
        aria-hidden="true"
      >
        <motion.span initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={seq(1.7)} className="text-[10px] uppercase tracking-[0.35em] text-dim">
          Scroll
        </motion.span>
        <span className="relative block h-px w-16 overflow-hidden bg-ice/15">
          <motion.span
            className="absolute inset-y-0 left-0 w-1/2 bg-ice"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: [0.76, 0, 0.24, 1] }}
          />
        </span>
      </motion.div>

      <motion.div aria-hidden="true" style={{ opacity: veil }} className="pointer-events-none absolute inset-0 z-20 bg-navy-950" />
    </section>
  );
}
