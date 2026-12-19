import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useRef, useState, type MouseEvent } from 'react';
import { about } from '../../data/profile';
import { EASE } from '../../lib/motion';
import { Item, Stagger } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/** Reference About card: spring 3D tilt, mouse spotlight, laser sweep, corner brackets, conic glow. */
function PortraitCard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useMotionValue(200);
  const sy = useMotionValue(200);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { damping: 18, stiffness: 220 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { damping: 18, stiffness: 220 });
  const spotlight = useTransform(
    [sx, sy],
    ([x, y]) => `radial-gradient(circle 240px at ${x}px ${y}px, rgba(255,255,255,0.35), rgba(156,195,255,0.18), transparent 80%)`,
  );

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || reduce) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    sx.set(e.clientX - r.left);
    sy.set(e.clientY - r.top);
  };
  const onLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  const bracket = 'absolute h-6 w-6 border-ice shadow-[0_0_10px_rgba(156,195,255,0.4)] transition-transform duration-500';

  return (
    <div className="relative flex items-center justify-center [perspective:1400px]">
      <motion.div
        aria-hidden="true"
        animate={{ scale: hovered ? 1.15 : 1, opacity: hovered ? 0.4 : 0.18, rotate: hovered ? 180 : 0 }}
        transition={{ duration: 3, ease: 'easeOut' }}
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-[conic-gradient(from_0deg,#9cc3ff_0%,#2f6bff_30%,transparent_60%,#9cc3ff_100%)] blur-2xl"
      />
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.2, ease: EASE }}
        className="group relative rounded-sm border border-ice/25 bg-navy-900/80 p-3.5 shadow-[0_25px_70px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-500 hover:border-ice/70"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-sm">
          <motion.div
            animate={{ x: hovered ? ['-100%', '200%'] : '-100%' }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            className="h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-ice/25 to-transparent"
          />
        </div>
        <div className={`${bracket} left-0 top-0 border-l-2 border-t-2 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5`} />
        <div className={`${bracket} right-0 top-0 border-r-2 border-t-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} />
        <div className={`${bracket} bottom-0 left-0 border-b-2 border-l-2 group-hover:-translate-x-0.5 group-hover:translate-y-0.5`} />
        <div className={`${bracket} bottom-0 right-0 border-b-2 border-r-2 group-hover:translate-x-0.5 group-hover:translate-y-0.5`} />

        <motion.div
          className="relative aspect-[4/5] w-[78vw] max-w-[390px] overflow-hidden rounded-sm bg-black"
          initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
          transition={{ duration: 1.5, ease: EASE, delay: 0.2 }}
        >
          <motion.img
            src="/images/about-portrait.webp"
            alt="RP Saibabu in a dark suit, portrait"
            width={403}
            height={480}
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { scale: 1.3 }}
            animate={inView ? { scale: 1 } : undefined}
            transition={{ duration: 1.9, ease: EASE, delay: 0.2 }}
            className="h-full w-full object-cover object-top brightness-[0.94] contrast-[1.06] transition-[filter] duration-700 group-hover:brightness-105 group-hover:contrast-[1.12]"
          />
          <motion.div
            className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-300"
            style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 z-20 flex items-end justify-between">
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-ice-soft/80">Chennai · India</span>
            <span className="font-script text-4xl leading-none text-ice-soft drop-shadow-[0_0_12px_rgba(207,224,255,0.5)] transition-colors group-hover:text-white">
              Saibabu
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative flex min-h-screen items-center overflow-hidden px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-[15%] top-1/4 h-[32rem] w-[32rem] rounded-full bg-ice blur-[160px]"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[15%] right-1/4 h-[28rem] w-[28rem] rounded-full bg-royal blur-[170px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div id="about-title" className="mb-8">
            <SectionHeading index="02" label="About Me" line1="A banker by experience." line2="A trainer by purpose." size="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem]" />
          </div>
          <Stagger gap={0.16}>
            <Item as="p" className="mb-6 max-w-xl text-sm font-light leading-[1.85] tracking-wide text-ink/90 md:text-[15px]">
              {about.lead}
            </Item>
            {about.body.map((p) => (
              <Item as="p" key={p} className="mb-5 max-w-xl text-xs font-light leading-[1.85] tracking-wide text-muted sm:text-sm md:text-[14px]">
                {p}
              </Item>
            ))}
            <Item className="mt-8 border-t border-ice/15 pt-6">
              <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.3em] text-dim">Experience across</span>
              <ul className="flex flex-wrap gap-2">
                {about.domains.map((d) => (
                  <li
                    key={d}
                    className="rounded-sm border border-ice/20 bg-navy-900 px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ice-soft transition-colors duration-300 hover:border-ice/60 hover:text-white"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </Item>
          </Stagger>
        </div>
        <div className="lg:col-span-5">
          <PortraitCard />
        </div>
      </div>
    </section>
  );
}
