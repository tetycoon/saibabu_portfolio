import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import type { MouseEvent } from 'react';
import { engagements, portfolio } from '../../data/profile';
import { EASE, fadeUp, stagger, viewportOnce } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';

function ProgramCard({ block, index }: { block: (typeof portfolio)[number]; index: number }) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(156,195,255,0.13), transparent 70%)`;
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  const wide = block.span === 'lg:col-span-12';

  return (
    <motion.article
      variants={fadeUp(30, 6, 0.9)}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(-400);
        y.set(-400);
      }}
      className={`${block.span} group relative overflow-hidden rounded-sm border border-ice/20 bg-navy-900/85 p-7 backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-ice/70 hover:shadow-[0_16px_45px_rgba(156,195,255,0.12)] sm:p-9`}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="hairline-center absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-ice/40 transition-colors group-hover:border-ice" />
      <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-ice/40 transition-colors group-hover:border-ice" />

      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.25em] text-ice transition-colors group-hover:text-ice-soft">{block.badge}</span>
          <span className="border border-ice/25 bg-navy-850 px-2.5 py-0.5 text-[10px] text-muted transition-all group-hover:border-ice/50 group-hover:text-white">
            {String(index + 1).padStart(2, '0')} / {String(portfolio.length).padStart(2, '0')}
          </span>
        </div>
        <h3 className="mb-6 font-display text-4xl uppercase tracking-wide text-white transition-colors group-hover:text-ice-soft sm:text-5xl">{block.title}</h3>
        <motion.ul variants={stagger(0.05, 0.3)} className={`flex flex-wrap gap-2 border-t border-ice/15 pt-5 ${wide ? 'lg:gap-3' : ''}`}>
          {block.items.map((item) => (
            <motion.li
              key={item}
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              className="rounded-sm border border-ice/20 bg-navy-850 px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ice-soft transition-all duration-300 group-hover:border-ice/40 hover:!border-ice hover:bg-ice hover:text-navy-950"
            >
              {item}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}

export function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="relative overflow-hidden px-6 pb-24 pt-8 sm:px-12 lg:px-20 lg:pb-32">
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[34rem] w-[34rem] rounded-full bg-royal/[0.07] blur-[170px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div id="programs-title" className="mb-12">
          <SectionHeading index="05" label="Training Portfolio" line1="Programs that move" line2="people and performance." />
        </div>

        <motion.div variants={stagger(0.14, 0.1)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {portfolio.map((block, i) => (
            <ProgramCard key={block.title} block={block} index={i} />
          ))}
        </motion.div>

        {/* Selected engagements — "Training Conducted" (PDF 1) */}
        <div className="mt-24">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: EASE }}
            className="mb-8 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.35em] text-ice"
          >
            Selected Training Engagements
            <span className="hairline block h-px w-20" />
          </motion.h3>
          <motion.ol variants={stagger(0.08, 0.05)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} className="border-t border-ice/15">
            {engagements.map((e, i) => (
              <motion.li key={e.detail} variants={fadeUp(16, 4, 0.8)} className="group relative overflow-hidden border-b border-ice/15">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-850 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <div className="relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-5 sm:grid-cols-[3rem_16rem_1fr_auto] sm:gap-x-6">
                  <span className="text-[10px] tracking-[0.25em] text-dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-2xl uppercase leading-none tracking-wide text-white transition-transform duration-500 group-hover:translate-x-1 sm:text-[1.7rem]">
                    {e.org}
                  </span>
                  <span className="col-start-2 text-xs font-light leading-relaxed text-muted transition-colors group-hover:text-ink sm:col-start-auto sm:text-[13px]">{e.detail}</span>
                  <span className="hidden text-ice opacity-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:block">↗</span>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
