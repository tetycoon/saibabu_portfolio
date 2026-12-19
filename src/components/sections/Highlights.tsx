import { motion } from 'framer-motion';
import { highlights, stats } from '../../data/profile';
import { EASE, viewportOnce } from '../../lib/motion';
import { Counter } from '../ui/Counter';
import { Item, Stagger } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="relative overflow-hidden px-6 pb-24 pt-28 sm:px-12 lg:px-20 lg:pb-32 lg:pt-36">
      <div className="pointer-events-none absolute left-1/3 top-0 h-[30rem] w-[30rem] rounded-full bg-royal/10 blur-[170px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div id="highlights-title">
            <SectionHeading index="01" label="Professional Highlights" line1="Twenty-five years." line2="One purpose." />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            className="max-w-sm text-xs font-light leading-relaxed text-muted sm:text-sm"
          >
            From the branch floors of ICICI Bank and Jana Small Finance Bank to the training floors of corporate and academic institutions.
          </motion.p>
        </div>

        {/* Stat strip (reference About metrics: Bebas numerals over tracked labels) */}
        <Stagger className="mb-20 grid grid-cols-2 gap-y-10 border-y border-ice/15 py-10 md:grid-cols-4" gap={0.12}>
          {stats.map((s, i) => (
            <Item key={s.label} className={`flex flex-col px-2 md:px-8 ${i > 0 ? 'md:border-l md:border-ice/10' : ''}`}>
              <Counter
                to={s.value}
                suffix={s.suffix}
                className={`font-display text-6xl leading-none tracking-tight sm:text-7xl ${i % 2 ? 'text-ice' : 'text-grad-silver'}`}
              />
              <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">{s.label}</span>
            </Item>
          ))}
        </Stagger>

        {/* Six highlights */}
        <Stagger className="grid grid-cols-1 gap-px overflow-hidden bg-ice/10 sm:grid-cols-2 lg:grid-cols-3" gap={0.1}>
          {highlights.map((h, i) => (
            <Item key={h.title} className="group relative bg-navy-950 p-7 transition-colors duration-500 hover:bg-navy-900 sm:p-9">
              <span className="absolute left-0 top-0 h-px w-0 bg-ice transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[10px] font-medium tracking-[0.3em] text-ice">0{i + 1}</span>
                <span className="text-xs text-dim transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice">↗</span>
              </div>
              {h.counter ? (
                <p className="mb-1 font-display text-4xl leading-none text-white">
                  <Counter to={h.counter} suffix={h.suffix} /> Years
                </p>
              ) : null}
              <h3 className={`font-display uppercase leading-[0.95] tracking-wide text-white transition-colors group-hover:text-ice-soft ${h.counter ? 'text-xl text-muted' : 'text-3xl'}`}>
                {h.counter ? 'of Industry Experience' : h.title}
              </h3>
              <p className="mt-3 text-xs font-light leading-relaxed tracking-wide text-muted">{h.sub}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
