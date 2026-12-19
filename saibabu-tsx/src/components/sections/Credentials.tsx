import { motion } from 'framer-motion';
import { achievements, additionalCertifications, credentials, education } from '../../data/profile';
import { EASE, fadeUp, stagger, viewportOnce } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';

function Check({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <motion.circle
        cx="12"
        cy="12"
        r="10.5"
        fill="none"
        stroke="#9cc3ff"
        strokeOpacity="0.5"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1, ease: EASE, delay }}
      />
      <motion.path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        stroke="#cfe0ff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: EASE, delay: delay + 0.5 }}
      />
    </svg>
  );
}

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="relative overflow-hidden px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
      <div className="pointer-events-none absolute -left-20 top-1/3 h-[30rem] w-[30rem] rounded-full bg-royal/10 blur-[170px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div id="credentials-title" className="mb-14">
          <SectionHeading index="09" label="Achievements & Credentials" line1="Proven in practice." line2="Certified in method." />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Achievements */}
          <motion.ol variants={stagger(0.1, 0.05)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-px bg-ice/10 sm:grid-cols-2 lg:col-span-8">
            {achievements.map((a, i) => (
              <motion.li key={a.title} variants={fadeUp(26, 6, 1)} className="group relative bg-navy-950 p-7 transition-colors duration-500 hover:bg-navy-900 sm:p-8">
                <span className="absolute bottom-0 left-0 h-px w-0 bg-ice transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                <span className="mb-5 block font-display text-5xl leading-none text-outline transition-colors duration-500 group-hover:text-ice/20">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mb-2 font-display text-2xl uppercase leading-none tracking-wide text-white transition-colors group-hover:text-ice-soft sm:text-[1.7rem]">{a.title}</h3>
                <p className="text-xs font-light leading-relaxed text-muted sm:text-[13px]">{a.text}</p>
              </motion.li>
            ))}
          </motion.ol>

          {/* Professional credentials */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={viewportOnce}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
            className="relative self-start overflow-hidden rounded-sm border border-ice/25 bg-navy-900 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] lg:col-span-4"
          >
            <div className="hairline-center absolute inset-x-0 top-0 h-px" />
            <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-ice/60" />
            <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-ice/60" />
            <span className="mb-6 block text-[10px] uppercase tracking-[0.3em] text-ice">// Professional Credentials</span>
            <ul className="space-y-5">
              {credentials.map((c, i) => (
                <li key={c} className="flex items-center gap-4 border-b border-ice/10 pb-5 last:border-0 last:pb-0">
                  <Check delay={0.3 + i * 0.15} />
                  <span className="text-[13px] font-medium uppercase leading-snug tracking-[0.1em] text-ink">{c}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative overflow-hidden px-6 pb-24 sm:px-12 lg:px-20 lg:pb-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div id="education-title" className="mb-12">
          <SectionHeading index="10" label="Education" line1="Grounded in finance." line2="Shaped by people." />
        </div>

        <ol>
          {education.map((e, i) => (
            <motion.li
              key={e.degree}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="group relative grid grid-cols-1 items-center gap-3 py-8 sm:grid-cols-[10rem_1fr] md:grid-cols-[14rem_1fr_auto] md:gap-10"
            >
              <motion.span
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, ease: EASE, delay: i * 0.1 } } }}
                className="absolute inset-x-0 top-0 h-px origin-left bg-ice/20"
              />
              <span className="overflow-hidden">
                <motion.span
                  variants={{ hidden: { y: '100%' }, visible: { y: '0%', transition: { duration: 1.1, ease: EASE, delay: 0.1 + i * 0.1 } } }}
                  className="block font-display text-7xl leading-none text-outline transition-[color] duration-700 group-hover:text-ice/90 md:text-8xl"
                >
                  {e.year}
                </motion.span>
              </span>
              <motion.div variants={fadeUp(20, 6, 1)} transition={{ delay: 0.2 }}>
                <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-wide text-white transition-colors group-hover:text-ice-soft sm:text-4xl">{e.degree}</h3>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ice">{e.spec}</p>
              </motion.div>
              <motion.p variants={fadeUp(20, 6, 1)} className="text-xs font-light tracking-wide text-muted sm:col-start-2 md:col-start-auto md:text-right md:text-sm">
                {e.school}
              </motion.p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1, ease: EASE }}
          className="flex flex-col gap-3 border-t border-ice/20 pt-8 sm:flex-row sm:items-center sm:gap-8"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-dim">Additional certifications</span>
          <ul className="flex flex-wrap gap-2">
            {additionalCertifications.map((c) => (
              <li key={c} className="rounded-sm border border-ice/20 bg-navy-900 px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-ice-soft">
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
