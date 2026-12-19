import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { journey, type JourneyStop } from '../../data/profile';
import { EASE } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';

function Stop({ stop, index, total }: { stop: JourneyStop; index: number; total: number }) {
  const ref = useRef<HTMLLIElement>(null);
  // Node "lights up" as the scroll-linked line reaches it.
  const lit = useInView(ref, { margin: '0px 0px -45% 0px' });
  const current = index === total - 1;
  const [start, end] = stop.period.split(' — ');

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: -15, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
      className="group relative flex flex-col items-start md:flex-row"
    >
      {/* period (desktop, left of track) */}
      <div className="hidden w-[200px] shrink-0 pr-10 pt-1 text-right md:block">
        <span className={`block font-display text-3xl leading-none transition-colors duration-500 ${lit ? 'text-ice-soft' : 'text-dim'}`}>{start.slice(-4)}</span>
        <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-dim group-hover:text-ice">{stop.period}</span>
      </div>

      {/* node */}
      <div className="absolute left-[19px] top-2 flex -translate-x-1/2 items-center justify-center md:left-[200px]">
        <div className="absolute h-7 w-7 rounded-full border border-ice/0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:border-ice/40" />
        {current && <span className="absolute h-5 w-5 animate-ping rounded-full bg-ice/30" />}
        <motion.div
          className="h-3 w-3 rounded-full border"
          animate={{
            backgroundColor: lit ? '#9cc3ff' : '#071230',
            borderColor: lit ? '#cfe0ff' : '#5d6f94',
            boxShadow: lit ? '0 0 14px #9cc3ff' : '0 0 0px rgba(0,0,0,0)',
          }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </div>

      {/* content */}
      <div className="ml-14 pl-2 md:ml-12">
        <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-ice md:hidden">{start} — {end}</span>
        <span className="mb-1 block text-[10px] font-medium uppercase tracking-[0.25em] text-ice/80">{String(index + 1).padStart(2, '0')} / {stop.org}</span>
        <h3 className="mb-3 font-display text-3xl uppercase leading-none tracking-wide text-white transition-colors group-hover:text-ice-soft sm:text-4xl lg:text-[2.75rem]">
          {stop.role}
        </h3>
        <ul className="max-w-xl space-y-1.5">
          {stop.points.map((p) => (
            <li key={p} className="relative pl-4 text-xs font-light leading-[1.75] text-muted transition-colors group-hover:text-ink/80 sm:text-[13px]">
              <span className="absolute left-0 top-[0.7em] h-px w-2 bg-ice/50" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative overflow-hidden px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ice/[0.04] blur-[150px]" />
      <div className="relative z-10 mx-auto max-w-5xl">
        <div id="journey-title" className="mb-20">
          <SectionHeading index="03" label="Professional Journey" line1="From the branch floor" line2="to the training floor." />
        </div>

        <div ref={ref} className="relative">
          <div className="absolute bottom-8 left-[19px] top-3 w-px bg-ice/15 md:left-[200px]" />
          <motion.div
            style={{ height }}
            className="absolute left-[18.5px] top-3 w-[2px] origin-top bg-gradient-to-b from-ice-soft via-ice to-royal/20 shadow-[0_0_10px_#9cc3ff] md:left-[199.5px]"
          />
          <ol className="space-y-16">
            {journey.map((stop, i) => (
              <Stop key={stop.role} stop={stop} index={i} total={journey.length} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
