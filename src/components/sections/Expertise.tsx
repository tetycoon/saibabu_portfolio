import { expertise } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';
import { FadeUp } from '../ui/Reveal';
import { ScrollStack, ScrollStackItem } from '../ui/ScrollStack';

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative px-6 pt-24 sm:px-12 lg:px-20 lg:pt-32">
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-[36rem] w-[36rem] rounded-full bg-royal/[0.07] blur-[180px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div id="expertise-title">
            <SectionHeading index="04" label="Core Expertise" line1="Four pillars." line2="One learning system." />
          </div>
          <FadeUp className="max-w-sm text-xs font-light leading-relaxed text-muted sm:text-sm" delay={0.2}>
            Scroll to stack each discipline: leadership, team effectiveness, behavioural skills and the BFSI domain.
          </FadeUp>
        </div>

        <ScrollStack>
          {expertise.map((e) => (
            <ScrollStackItem key={e.no}>
              <article className="group relative w-full overflow-hidden rounded-2xl border border-ice/25 bg-navy-900 p-7 shadow-[0_25px_70px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-ice/70 sm:p-10 lg:p-12">
                {/* dims when buried in the stack */}
                <div className="pointer-events-none absolute inset-0 z-20 bg-navy-950" style={{ opacity: 'calc(var(--buried, 0) * 0.55)' }} />
                <div className="hairline-center absolute inset-x-0 top-0 h-px" />
                <div className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-ice/60 transition-colors group-hover:border-ice" />
                <div className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-ice/60 transition-colors group-hover:border-ice" />
                <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-ice/60 transition-colors group-hover:border-ice" />
                <div className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-ice/60 transition-colors group-hover:border-ice" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-royal/20 opacity-60 blur-[100px] transition-opacity duration-700 group-hover:opacity-100" />

                <span className="pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[9rem] leading-none text-ice/[0.05] sm:text-[12rem]">{e.no}</span>

                <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-xs font-bold text-ice">{e.no} //</span>
                      <span className="text-[10.5px] uppercase tracking-[0.25em] text-muted">{e.tag}</span>
                    </div>
                    <h3 className="mb-4 font-display text-5xl uppercase leading-[0.9] tracking-tight text-white transition-colors group-hover:text-ice-soft sm:text-6xl lg:text-7xl">
                      {e.title}
                    </h3>
                    <p className="max-w-md text-xs font-light leading-[1.85] tracking-wide text-muted sm:text-sm">{e.description}</p>
                  </div>
                  <div className="lg:col-span-6 lg:border-l lg:border-ice/15 lg:pl-10">
                    <span className="mb-3 block text-[9.5px] uppercase tracking-[0.25em] text-dim">// Focus areas</span>
                    <ul className="divide-y divide-ice/10 border-y border-ice/10">
                      {e.items.map((item, i) => (
                        <li key={item} className="group/item flex items-center justify-between py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ink/85 transition-colors hover:text-white sm:text-[13px]">
                          <span className="flex items-center gap-4">
                            <span className="w-5 text-[10px] text-ice/70">{String(i + 1).padStart(2, '0')}</span>
                            <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/item:translate-x-1.5">{item}</span>
                          </span>
                          <span className="text-ice opacity-0 transition-opacity group-hover/item:opacity-100">→</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
