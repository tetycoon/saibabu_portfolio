import { motion, useReducedMotion } from 'framer-motion';
import { organizations } from '../../data/profile';
import { fadeUp, stagger } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';

function Logo({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-sm border border-white/60 bg-white px-6 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(156,195,255,0.25)] sm:h-28 sm:w-56">
      <img
        src={logo}
        alt={name}
        loading="lazy"
        decoding="async"
        className="max-h-14 max-w-full object-contain grayscale-[35%] transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:grayscale-0 sm:max-h-16"
      />
    </div>
  );
}

/** Infinite logo marquee (pauses on hover); a staggered grid with reduced motion. */
export function Organizations() {
  const reduce = useReducedMotion();
  const half = Math.ceil(organizations.length / 2);
  const rows = [organizations.slice(0, half), organizations.slice(half)];

  return (
    <section id="organizations" aria-labelledby="orgs-title" className="relative overflow-hidden py-24 lg:py-32">
      <div className="relative z-10 mb-14 px-6 sm:px-12 lg:px-20">
        <div id="orgs-title" className="mx-auto max-w-7xl">
          <SectionHeading index="08" label="Organizations Associated" line1="Trusted across banking," line2="industry and academia." />
        </div>
      </div>

      {reduce ? (
        <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-6">
          {organizations.map((o) => (
            <li key={o.name}>
              <Logo {...o} />
            </li>
          ))}
        </ul>
      ) : (
        <motion.div variants={stagger(0.2, 0)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="space-y-5">
          <ul className="sr-only">
            {organizations.map((o) => (
              <li key={o.name}>{o.name}</li>
            ))}
          </ul>
          {rows.map((row, r) => (
            <motion.div
              key={r}
              variants={fadeUp(30, 6, 1.2)}
              aria-hidden="true"
              className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
            >
              <div className="marquee-track flex w-max gap-5" data-reverse={r === 1} style={{ ['--marquee-duration' as string]: '38s' }}>
                {[...row, ...row, ...row, ...row].map((o, i) => (
                  <Logo key={`${o.name}-${i}`} {...o} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
