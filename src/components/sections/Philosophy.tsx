import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { philosophy, pillars } from '../../data/profile';
import { Eyebrow } from '../ui/SectionHeading';
import { Item, Stagger } from '../ui/Reveal';

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.2em] inline-block">
      {word}
    </motion.span>
  );
}

/** Scroll-scrubbed manifesto: each word brightens as the reader scrolls through it. */
export function Philosophy() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = philosophy.split(' ');

  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden border-y border-ice/10 bg-navy-900 px-6 py-28 sm:px-12 lg:px-20 lg:py-40">
      <div className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-royal/15 blur-[160px]" />
      <div className="relative mx-auto max-w-6xl">
        <div id="philosophy-title">
          <Eyebrow index="07" label="Training Philosophy" />
        </div>
        <span aria-hidden="true" className="mb-2 block font-display text-7xl leading-none text-ice/40">“</span>
        <p ref={ref} aria-label={philosophy} className="font-display text-[2.6rem] uppercase leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[5.2rem]">
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </span>
        </p>

        <Stagger className="mt-16 grid grid-cols-2 gap-px bg-ice/10 sm:grid-cols-4" gap={0.12}>
          {pillars.map((p) => {
            const [a, b] = p.split(' ');
            return (
              <Item key={p} className="group bg-navy-900 px-5 py-6 transition-colors duration-500 hover:bg-navy-850">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-ice transition-transform duration-500 group-hover:translate-x-1">{a}</span>
                <span className="block font-display text-3xl uppercase leading-none text-white sm:text-4xl">{b}</span>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
